"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ScreenShotManager = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
GlobalData_1 = require("../../GlobalData");
class ScreenShotManager
{
    static Clear()
    {
        this.ResetScreenShot()
    }
    static PrepareTakeScreenshot(e, t, r, o, s, i; a = 0; n = 0; c = 1)
    {
        this.ResetScreenShot();
        t = Vector2D_1.Vector2D.Create(t, r);
        r = Vector2D_1.Vector2D.Create(o, s);
        o = GlobalData_1.GlobalData.World;
        return this.nvo = UE.KuroGameScreenshotBPLibrary.PrepareTakeScreenshot(o, e, t.ToUeVector2D(), r.ToUeVector2D(), a, n, i, c);
        this.nvo
    }
    static ResetScreenShot()
    {
        this.nvo && this.nvo.IsValid() && this.nvo.Reset();
        this.nvo = void 0
    }
    static RequestIOSPhotoLibraryAuthorization()
    {
        this.nvo?.RequestIOSPhotoLibraryAuthorization()
    }
    static async TakeFullScreenShotToTextureAsync()
    {
        var e = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        return await this.TakeScreenShotToTextureAsync(0, 0, e.X, e.Y)
    }
    static async TakeScreenShotToTextureAsync(e, t, r, o)
    {
        if (Info_1.Info.IsPs5Platform() || Info_1.Info.IsXSXPlatform()) return await new Promise(e =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                e()
            })
        });
        this.CreateTextureFromBuffer(e, t, r, o);
        e = this.PrepareTakeScreenshot("", e, t, r, o, !1);
        const s = new CustomPromise_1.CustomPromise;
        return e.OnTakeScreenshotCapturedDelegate.Add((e, t, r) =>
        {
            e = UE.LGUIBPLibrary.CreateTexture2DFromColors(e, t, r);
            s.SetResult(e)
        }), e?.TakeScreenshot(), await s.Promise
    }
    static CreateTextureFromBuffer(e, t, r, o)
    {
        return UE.LGUIBPLibrary.CreateTexture2DFromBuffer(e, r, t, o)
    }
}(exports.ScreenShotManager = ScreenShotManager).nvo = void 0;
//# sourceMappingURL=ScreenShotManager.js.map
