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
TimeOfDayController_1 = require("../../../../TimeOfDay/TimeOfDayController");
TimeOfDayDefine_1 = require("../../../../TimeOfDay/TimeOfDayDefine");
TimeOfDayModel_1 = require("../../../../TimeOfDay/TimeOfDayModel");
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
            i = Math.round(e.Value);
            e.SetValue(i, !1), i !== this.VJS && (this.VJS = i; this.w11(i), TimeOfDayController_1.TimeOfDayController.SetLocalTimeWithoutSync(i * TimeOfDayDefine_1.TOD_SECOND_PER_HOUR))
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
        var e = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
        e = Math.floor(TimeOfDayModel_1.TodDayTime.ConvertToHour(e));
        this.VJS = e;
        this.w11(e);
        this.GetSlider(2)?.SetValue(e, !1)
    }
    w11(e)
    {
        this.GetText(1)?.SetText(e.toString().padStart(2, "0") + ":00")
    }
}
exports.PhotoTimeSetItem = PhotoTimeSetItem;
//# sourceMappingURL=PhotoTimeSetItem.js.map
