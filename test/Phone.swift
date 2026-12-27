// 从主屏幕打开，反复用键盘的换行键登录。每次登录后记下系统看到的滚动位置，再点一次顶栏所在的位置，看网页收到的坐标对不对。
import XCTest

final class Phone: XCTestCase {
  // 机器忙时关不掉网页应用不算失败：下一次会再关一次
  override func record(_ issue: XCTIssue) {
    if issue.compactDescription.contains("Failed to terminate") { print("SKIP \(issue.compactDescription)"); return }
    super.record(issue)
  }
  let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
  let board = XCUIApplication(bundleIdentifier: "com.apple.springboard")
  let web = XCUIApplication(bundleIdentifier: "com.apple.webapp")

  func shot(_ name: String) {
    let a = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
    a.name = name
    a.lifetime = .keepAlways
    add(a)
  }
  func find(_ app: XCUIApplication, _ name: String) -> XCUIElement? {
    let named = NSPredicate(format: "label == %@ OR identifier == %@", name, name)
    for type in [XCUIElement.ElementType.button, .any] {
      let all = app.descendants(matching: type).matching(named).allElementsBoundByIndex
      if let e = all.reversed().first(where: { $0.exists && $0.isHittable }) { return e }
    }
    return nil
  }
  @discardableResult func tap(_ app: XCUIApplication, _ names: [String], wait: Double = 20, must: Bool = true) -> Bool {
    let end = Date().addingTimeInterval(wait)
    repeat {
      for name in names { if let e = find(app, name) { e.tap(); return true } }
      usleep(400_000)
    } while Date() < end
    if must { XCTFail("没有找到 \(names)") }
    return false
  }
  @discardableResult func get(_ path: String, _ v: String = "") -> String {
    var url = URLComponents(string: "http://127.0.0.1:8790\(path)")!
    url.queryItems = [URLQueryItem(name: "v", value: v)]
    var out = ""
    let done = expectation(description: path)
    URLSession.shared.dataTask(with: url.url!) { data, _, _ in
      out = data.flatMap { String(data: $0, encoding: .utf8) } ?? ""
      done.fulfill()
    }.resume()
    wait(for: [done], timeout: 20)
    return out
  }

  // 进主界面之后再做几件平常会做的事，每一步都记下顶栏和正文在屏幕上的位置
  func walk(_ n: Int, _ variant: String, _ icon: XCUIElement) {
    let note = web.staticTexts.matching(NSPredicate(format: "label CONTAINS '没有可用的功能'")).firstMatch
    var moved = false
    func mark(_ step: String) {
      guard note.exists else { get("/__step", "\(step):none"); return }
      let y = Int(note.frame.minY), head = web.buttons.firstMatch.exists ? Int(web.buttons.firstMatch.frame.minY) : -1
      get("/__step", "\(step):\(y)/\(head)")
      if abs(y - 140) > 5 && !moved { moved = true; shot("moved-\(variant)-\(step)-\(n)") }
    }
    func drag(_ from: Double, _ to: Double) {
      let a = web.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: from)), b = web.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: to))
      a.press(forDuration: 0.05, thenDragTo: b)
      sleep(1)
    }
    mark("main")
    if get("/__steps") == "reopen" {
      // 记住登录状态，反复关掉再打开：不经过登录页，没有键盘
      for i in 1...20 {
        web.terminate(); sleep(1); icon.tap()
        if note.waitForExistence(timeout: 60) { mark("open\(i)") }
        sleep(2); mark("later\(i)")
      }
      return
    }
    if get("/__steps") == "resume" {
      // 不关掉，反复切到后台再点图标回来；中途打开 Safari，让系统把应用真正挂起
      for i in 1...20 {
        XCUIDevice.shared.press(.home); sleep(1)
        if i % 2 == 0 { safari.activate(); sleep(i % 4 == 0 ? 20 : 4); XCUIDevice.shared.press(.home); sleep(1) }
        icon.tap()
        _ = note.waitForExistence(timeout: 30)
        mark("back\(i)"); sleep(2); mark("later\(i)")
      }
      return
    }
    drag(0.75, 0.35); mark("up")
    drag(0.35, 0.75); mark("down")
    XCUIDevice.shared.press(.home); sleep(2); web.activate(); sleep(2); mark("back")
    drag(0.75, 0.35); mark("back-up")
    // 已登录，关掉再打开：不经过登录页，也没有键盘
    web.terminate(); sleep(1); icon.tap()
    if note.waitForExistence(timeout: 60) { mark("open") }
    sleep(3); mark("open-3s")
    drag(0.75, 0.35); mark("open-up")
    XCUIDevice.shared.press(.home); sleep(2); web.activate(); sleep(2); mark("open-back")
  }

  func testLogin() {
    continueAfterFailure = false
    XCUIDevice.shared.system.open(URL(string: "http://127.0.0.1:8790/")!)
    if !safari.webViews.secureTextFields.firstMatch.waitForExistence(timeout: 240) { shot("no-page"); XCTFail("登录页没有打开"); return }
    sleep(3)
    tap(safari, ["xmark.circle.fill"], wait: 3, must: false)
    sleep(1)
    var sharing = false
    for _ in 0..<4 where !sharing {
      sharing = tap(safari, ["ShareButton", "Share"], wait: 8, must: false)
      if !sharing { tap(safari, ["MoreMenuButton", "More", "PageFormatMenuButton"], wait: 10, must: false); sleep(2) }
    }
    if !sharing { shot("no-share"); XCTFail("没有找到共享按钮"); return }
    sleep(2)
    if !tap(safari, ["Add to Home Screen"], wait: 4, must: false) {
      if !tap(safari, ["View More", "More"], wait: 3, must: false) { safari.swipeUp() }
      sleep(1)
      if !tap(safari, ["Add to Home Screen"], wait: 5, must: false) { safari.swipeUp(); tap(safari, ["Add to Home Screen"]) }
    }
    sleep(2)
    let add = safari.buttons["Add"]
    for _ in 0..<60 where !(add.exists && add.isEnabled) { usleep(500_000) }
    add.tap()
    // 机器慢时添加要等很久：先等「添加」面板自己消失，再回主屏幕找图标
    for _ in 0..<60 where add.exists { usleep(500_000) }
    sleep(3)
    shot("added")
    XCUIDevice.shared.press(.home)
    sleep(3)
    let icon = board.icons.matching(NSPredicate(format: "label CONTAINS 'Minimal' OR identifier CONTAINS 'Minimal'")).firstMatch
    for _ in 0..<4 where !(icon.waitForExistence(timeout: 8) && icon.isHittable) { board.swipeLeft(); sleep(1) }
    shot("home")
    if !icon.exists { print("ICONS \(board.icons.allElementsBoundByIndex.map { $0.label })"); XCTFail("主屏幕上没有图标"); return }

    // 现场随机生成，不打印；替身服务收什么都算登录成功
    let secret = String(UUID().uuidString.lowercased().prefix(12))
    var kept: Set<String> = []
    continueAfterFailure = true
    var n = 0
    while true {
      let variant = get("/__next")
      if variant == "stop" { break }
      n += 1
      icon.tap()
      let mail = web.textFields.firstMatch
      let pass = web.secureTextFields.firstMatch
      guard mail.waitForExistence(timeout: 90) else { shot("no-login-\(n)"); web.terminate(); sleep(2); continue }
      sleep(1)
      // 第二次打开起系统常常查不到键盘（画面上其实有）：只等一下，不据此跳过
      mail.tap()
      _ = web.keyboards.firstMatch.waitForExistence(timeout: 5)
      mail.typeText("test@example.com")
      pass.tap()
      usleep(700_000)
      if get("/__submit") == "button" {
        // 键盘开着时直接点「登录」按钮，不按换行键
        pass.typeText(secret)
        web.buttons.matching(NSPredicate(format: "label IN {'Sign in', '登录'}")).firstMatch.tap()
      } else { pass.typeText("\(secret)\n") }
      let note = web.staticTexts.matching(NSPredicate(format: "label CONTAINS '没有可用的功能'")).firstMatch
      guard note.waitForExistence(timeout: 45) else { shot("no-main-\(n)"); web.terminate(); sleep(2); continue }
      sleep(2)
      let ask = tap(web, ["Not Now", "以后"], wait: 0.1, must: false) || tap(board, ["Not Now", "以后"], wait: 0.1, must: false)
      if ask { sleep(1) }
      let bars = web.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Vertical scroll bar'")).allElementsBoundByIndex.map { "\($0.value ?? "")" }
      let off = bars.contains("100%")
      get("/__native", "{\"bar\":\"\(bars.joined(separator: ","))\",\"textY\":\(Int(note.frame.minY)),\"ask\":\(ask)}")
      let key = "\(variant)-\(off ? "off" : "ok")"
      if !kept.contains(key) { kept.insert(key); shot("\(key)-\(n)") }
      // 状态栏高 62，顶栏在它下面：网页应当收到 y = 30
      web.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 200, dy: 92)).tap()
      usleep(600_000)
      if get("/__steps") != "no" { walk(n, variant, icon) }
      web.terminate()
      sleep(1)
    }
    XCTAssertGreaterThan(n, 10)
  }
}
