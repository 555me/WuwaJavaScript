"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ScreenShotManager = void 0;
const UE = require("ue");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
GameUtils_1 = require("../../GameUtils");
GlobalData_1 = require("../../GlobalData");
class ScreenShotManager
{
    static Clear()
    {
        this.ResetScreenShot()
    }
    static PrepareTakeScreenshot(t, e, r, a, s, i; o = 0; c = 0; h = 1)
    {
        this.ResetScreenShot();
        e = Vector2D_1.Vector2D.Create(e, r);
        r = Vector2D_1.Vector2D.Create(a, s);
        a = GlobalData_1.GlobalData.World;
        return this.nvo = UE.KuroGameScreenshotBPLibrary.PrepareTakeScreenshot(a, t, e.ToUeVector2D(), r.ToUeVector2D(), o, c, i, h);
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
    static async TakeFullScreenShotToTextureAsync(t = !0)
    {
        t = UE.LGUIBPLibrary.CreateTextureFromScreenShot(t);
        return await GameUtils_1.GameUtils.WaitFrame(), await GameUtils_1.GameUtils.WaitFrame(), t
    }
    static CreateTextureFromBuffer(t, e, r, a)
    {
        return UE.LGUIBPLibrary.CreateTexture2DFromBuffer(t, r, e, a)
    }
}(exports.ScreenShotManager = ScreenShotManager).nvo = void 0;
//# sourceMappingURL=ScreenShotManager.js.map
