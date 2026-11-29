"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LawlessZoneAlertView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
EffectUtil_1 = require("../../../Utils/EffectUtil");
AlertAreaBarProgress_1 = require("../AlertAreaBarProgress");
WARNING_PERCENT = 80;
FULL_ALERT_PERCENT = 100;
INVALID_AREA_ID = 0;
SCREEN_EFFECT_DURATION = 3e3;
BAR_PROGRESS_DURATION = 300;
DECREASE_BAR_PROGRESS_DURATION = 300;
class LawlessZoneAlertView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.WUS = void 0;
        this.KUS = void 0;
        this.L9e = INVALID_AREA_ID;
        this.EMl = 0;
        this.SbS = !1;
        this.QUS = 0;
        this.XUS = 0;
        this.YUS = 0;
        this.zUS = 0;
        this.JUS = 0;
        this.ZUS = 0;
        this.exS = 0;
        this.TMl = t =>
        {
            this.L9e !== t || (this.EMl = ModelManager_1.ModelManager.AlertAreaModel.GetAreaAlertValue(t); this.SbS) || (this.EMl >= FULL_ALERT_PERCENT && (this.EMl = FULL_ALERT_PERCENT; this.SbS = !0); this.txS(this.EMl))
        };
        this.aKa = 0;
        this.ixS = !1;
        this.rxS = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UISprite]]
    }
    OnStart()
    {
        this.L9e = this.OpenParam;
        this.EMl = ModelManager_1.ModelManager.AlertAreaModel.GetAreaAlertValue(this.L9e);
        this.WUS = new AlertAreaBarProgress_1.AlertAreaBarProgress;
        this.KUS = new AlertAreaBarProgress_1.AlertAreaBarProgress;
        this.WUS.Initialize(this.GetSprite(0); this.GetSprite(1); this.GetSprite(2));
        this.KUS.Initialize(this.GetSprite(3); this.GetSprite(4); this.GetSprite(5));
        this.XUS = this.EMl;
        this.YUS = this.EMl;
        this.ZUS = this.EMl;
        this.SbS = this.EMl >= FULL_ALERT_PERCENT;
        this.tAl(this.EMl, !1);
        this.oxS(this.EMl)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateAreaAlertValue; this.TMl)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateAreaAlertValue; this.TMl)
    }
    OnTick(t)
    {
        var i = this.nxS(t);
        this.sxS(t, i)
    }
    OnBeforeDestroy()
    {
        this.axS();
        this.WUS = void 0;
        this.KUS = void 0;
        this.L9e = INVALID_AREA_ID;
        this.EMl = 0;
        this.SbS = !1;
        this.QUS = 0;
        this.XUS = 0;
        this.YUS = 0;
        this.zUS = 0;
        this.JUS = 0;
        this.ZUS = 0;
        this.exS = 0
    }
    txS(t)
    {
        this.ZUS = Math.max(0, Math.min(t, FULL_ALERT_PERCENT));
        this.zUS = this.XUS;
        this.JUS = this.YUS;
        this.exS = 0;
        this.ZUS > this.XUS ? (this.YUS = this.XUS; this.JUS = this.XUS; this.oxS(this.YUS); this.QUS = 1) : this.ZUS < this.XUS ? (this.QUS = 2; this.hxS(!1)) : this.ZUS < this.YUS ? this.QUS = 3 : (this.QUS = 0; this.hxS(!1))
    }
    nxS(t)
    {
        if (0 === this.QUS) return !1;
        if (this.exS += t; 1 === this.QUS)
        {
            const i = Math.min(this.exS / BAR_PROGRESS_DURATION, 1);
            this.XUS = this.bTu(this.zUS; this.ZUS, i);
            this.YUS = this.bTu(this.JUS; this.ZUS, i);
            this.tAl(this.XUS, !0);
            this.oxS(this.YUS), 1 <= i && (this.QUS = 0; this.hxS(!1))
        }
        else if (2 === this.QUS)
        {
            const i = Math.min(this.exS / BAR_PROGRESS_DURATION, 1);
            this.XUS = this.bTu(this.zUS; this.ZUS, i);
            this.tAl(this.XUS, !1), 1 <= i && (this.QUS = 3; this.JUS = this.YUS; this.exS = 0)
        }
        else
        {
            const i = Math.min(this.exS / DECREASE_BAR_PROGRESS_DURATION, 1);
            this.YUS = this.bTu(this.JUS; this.ZUS, i);
            this.oxS(this.YUS), 1 <= i && (this.QUS = 0)
        }
        return !0
    }
    bTu(t, i, s)
    {
        return t + (i - t) * s
    }
    tAl(t, i)
    {
        this.WUS?.SetBarProgressByPercent(t, i);
        this.KUS?.SetBarProgressByPercent(t, i)
    }
    oxS(t)
    {
        this.WUS?.SetDecreaseBarProgressByPercent(t);
        this.KUS?.SetDecreaseBarProgressByPercent(t)
    }
    hxS(t)
    {
        this.WUS?.SetFrontLightActive(t);
        this.KUS?.SetFrontLightActive(t)
    }
    sxS(t, i)
    {
        i ? this.mW_() : (i = this.rxS; this.rxS -= t; this.rxS <= 0 && 0 < i && this.axS())
    }
    mW_()
    {
        var t;
        i = this.XUS >= WARNING_PERCENT;
        this.ixS === i && 0 < this.rxS || (0 !== this.aKa && this.axS(); t = i ? "LawlessZoneNormalScreenEffect" : "LawlessZoneWarningScreenEffect"; t = EffectUtil_1.EffectUtil.GetEffectPath(t); this.aKa = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(t, "Ui.GameplayUi"); this.rxS = SCREEN_EFFECT_DURATION; this.ixS = i)
    }
    axS()
    {
        (this.rxS = 0) !== this.aKa && (ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.aKa); this.aKa = 0)
    }
}
exports.LawlessZoneAlertView = LawlessZoneAlertView;
//# sourceMappingURL=LawlessZoneAlertView.js.map
