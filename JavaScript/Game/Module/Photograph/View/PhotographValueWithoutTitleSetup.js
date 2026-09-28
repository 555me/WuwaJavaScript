"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotographValueWithoutTitleSetup = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
PhotographController_1 = require("../PhotographController");
PhotographSetupBase_1 = require("./PhotographSetupBase");
class PhotographValueWithoutTitleSetup extends PhotographSetupBase_1.PhotographSetupBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.pQi = (t; e = 0) =>
        {
            let i = t;
            var s;
            this.SetupConfig.IsReverseSet && (s = this.SetupConfig.ValueRange; i = MathUtils_1.MathUtils.RangeClamp(t, s[0], s[1], s[1], s[0])), PhotographController_1.PhotographController.SetPhotographOption(this.SetupConfig.ValueType, MathUtils_1.MathUtils.GetFloatPointFloor(i; this.SetupConfig.Digits));
            this.Jkl(i)
        };
        this.Fc_ = () =>
        {
            var t = this.SetupConfig.ValueRange;
            e = t[2];
            let i = e;
            this.SetupConfig.IsReverseSet && (i = MathUtils_1.MathUtils.RangeClamp(e, t[0], t[1], t[1], t[0]));
            this.GetSlider(0).SetValue(i, !0)
        };
        this.WKi = () =>
        {
            this.SetupConfig && this.Refresh()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[2, UE.UIText], [0, UE.UISliderComponent], [1, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent]];
        this.BtnBindInfo = [[4;
this.Fc_]]
    }
    OnStart()
    {
        this.GetSlider(0).OnValueChangeCb.Bind(this.pQi);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnResetPhotographCamera; this.WKi)
    }
    OnBeforeDestroy()
    {
        this.GetSlider(0).OnValueChangeCb.Unbind();
        this.SPe = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnResetPhotographCamera; this.WKi)
    }
    OnBeforeShow()
    {
        this.SPe?.PlayLevelSequenceByName("Start01")
    }
    Jkl(t)
    {
        this.GetText(2).SetText("" + MathUtils_1.MathUtils.GetFloatPointFloorString(t; this.SetupConfig.Digits) + this.SetupConfig.Unit)
    }
    Refresh()
    {
        if (this.SetupConfig && 3 === this.SetupConfig.Type)
        {
            var e = this.GetSlider(0);
            i = this.SetupConfig.ValueRange;
            e.SetMinValue(i[0], !1, !1);
            e.SetMaxValue(i[1], !1, !1);
            let t = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType);
            i = (t = this.SetupConfig.IsReverseSet ? MathUtils_1.MathUtils.RangeClamp(t ?? i[2], i[0], i[1], i[1], i[0]) : t) ?? i[2];
            e.SetValue(i, !1);
            this.Jkl(i)
        }
    }
}
exports.PhotographValueWithoutTitleSetup = PhotographValueWithoutTitleSetup;
//# sourceMappingURL=PhotographValueWithoutTitleSetup.js.map
