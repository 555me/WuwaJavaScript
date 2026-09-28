"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoTimeSetItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
TimeOfDayModel_1 = require("../../../../TimeOfDay/TimeOfDayModel");
PhotographController_1 = require("../../../PhotographController");
PhotographDefine_1 = require("../../../PhotographDefine");
APPLY_DELAY = 200;
class PhotoTimeSetItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.VJS = -1;
        this.j3 = void 0;
        this.pQi = e =>
        {
            e = Math.round(e);
            this.w11(e);
            this.j3?.Remove();
            this.j3 = TimerSystem_1.RealTimeTimerSystem.Delay(this.HJS, APPLY_DELAY)
        };
        this.HJS = () =>
        {
            this.j3 = void 0;
            var e = this.GetSlider(2);
            t = Math.round(e.Value);
            e.SetValue(t, !1), t !== this.VJS && (this.VJS = t; this.w11(t); this.wJS()?.SetPhotoTime(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UISliderComponent], [3, UE.UISprite]]
    }
    OnStart()
    {
        var e = this.GetSlider(2);
        e?.SetMinValue(PhotographDefine_1.ENV_TIME_MIN, !1, !1), e?.SetMaxValue(PhotographDefine_1.ENV_TIME_MAX, !1, !1), e?.OnValueChangeCb.Bind(this.pQi)
    }
    OnBeforeDestroy()
    {
        this.GetSlider(2)?.OnValueChangeCb.Unbind();
        this.j3?.Remove();
        this.j3 = void 0
    }
    Refresh()
    {
        this.j3?.Remove();
        this.j3 = void 0;
        var e = this.wJS()?.GetPhotoTime() ?? TimeOfDayModel_1.TodDayTime.ConvertToHour(ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second);
        e = Math.floor(e);
        this.VJS = e;
        this.w11(e);
        this.GetSlider(2)?.SetValue(e, !1)
    }
    wJS()
    {
        return PhotographController_1.PhotographController.GetPhotoCameraComponent(8)
    }
    w11(e)
    {
        this.GetText(1)?.SetText(e.toString().padStart(2, "0") + ":00")
    }
}
exports.PhotoTimeSetItem = PhotoTimeSetItem;
//# sourceMappingURL=PhotoTimeSetItem.js.map
