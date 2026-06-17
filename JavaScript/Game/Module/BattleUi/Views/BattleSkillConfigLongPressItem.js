"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleSkillConfigLongPressItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
TimeUtil_1 = require("../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
BattleSkillInputHandler_1 = require("./BattleSkillInputHandler");
BattleUiTweenAnimPlayer_1 = require("./BattleUiTweenAnimPlayer");
MotorcyclePercentMachine_1 = require("./Motorcycle/MotorcyclePercentMachine");
class BattleSkillConfigLongPressItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.HIt = void 0;
        this._ii = 0;
        this.TargetActive = !1;
        this.Xvp = void 0;
        this.IO = void 0;
        this.r1t = 0;
        this.ae = 0;
        this.UOt = !0;
        this.Eah = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer;
        this.vXC = void 0;
        this.uvl = t =>
        {

            this.yXC(t) && (this.r1t <= 0 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "技能按钮长按提示播放失败, 长按时间不合法", ["duration";
this.r1t]) : this.Yvp())
        };
        this.mvl = t =>
        {

            this.yXC(t) && (this.zvp(); this.Xvp?.SetFillAmount(0))
        };
        this.Jvp = !1;
        this.sLp = 0;
        this.Mot = void 0;
        this.eyp = void 0;
        this.aLp = void 0;
        this.Zvp = 0;
        this.typ = 1;
        this.hLp = new MotorcyclePercentMachine_1.MotorcyclePercentMachine;
        this.lLp = !0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UISprite]]
    }
    OnStart()
    {

        this.Xvp = this.GetTexture(0);
        this.Xvp.SetFillAmount(0);
        this.Eah.InitTweenAnim(4; this.GetItem(4));
        this.SetComponentActive(this.TargetActive);
        this.HIt = new BattleSkillInputHandler_1.BattleSkillInputHandler;
        this.HIt.InitCallback(this.uvl; this.mvl);
        this.IO && (this.HIt.SetActionType(this.IO); this.HIt.AddActionTypes(this.vXC));
        this.ryp();
        this.Owt(0, !0)
    }
    OnBeforeShow()
    {

        this.HIt && ControllerHolder_1.ControllerHolder.InputController.AddInputHandler(this.HIt)
    }
    OnAfterHide()
    {

        this.HIt && ControllerHolder_1.ControllerHolder.InputController.RemoveInputHandler(this.HIt)
    }
    SetComponentActive(t)
    {

        this.TargetActive === t && !this.UOt || (this.TargetActive = t; this.InAsyncLoading()) || (this.UOt = !1; this.SetActive(t); this.Xvp?.SetFillAmount(0))
    }
    SetAction(t)
    {

        this.IO !== t && (this.IO = t; this.HIt?.SetActionType(t); this.HIt?.AddActionTypes(this.vXC); this.zvp(); this.Xvp?.SetFillAmount(0))
    }
    SetSharedFxActions(t)
    {

        this.vXC = t;
        this.HIt?.AddActionTypes(t)
    }
    yXC(t)
    {

        return !(!this.vXC || !this.vXC.includes(t)) || this.IO === t
    }
    SetDuration(t)
    {

        this.r1t = t * TimeUtil_1.TimeUtil.InverseMillisecond
    }
    Yvp()
    {

        this.ae = Time_1.Time.WorldTime
    }
    zvp()
    {

        this.ae = 0;
        this.Xvp?.SetFillAmount(0)
    }
    Tick(t)
    {

        var i;
        0 === this._ii ? this.ae <= 0 || this.r1t <= 0 || (i = Time_1.Time.WorldTime - this.ae; 1 === (i = Math.min(1, i / this.r1t)) ? this.zvp() : this.Xvp?.SetFillAmount(i)) : this._Lp(t)
    }
    Owt(t; i = !1)
    {

        var s;
        this._ii === t && !i || (i = 0 === t; s = this.Jvp; this.GetItem(5).SetUIActive(i); this.GetItem(1).SetUIActive(!s); this.GetItem(6).SetUIActive(!i); this.GetItem(2).SetUIActive(s), (0 === t ? this.Xvp : (this.GetText(3).SetText("0"); this.eyp))?.SetFillAmount(0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 状态", ["cid";
this.ComponentId], ["action";
this.IO], ["state", t]); this._ii = t)
    }
    ryp()
    {

        this.eyp || (this.eyp = this.GetTexture(7); this.GetText(3).SetText("0"); this.aLp = this.GetSprite(8));
        this.RefreshAttributeValue(this.Zvp)
    }
    SetCustomLogicParam(i; s = -1; e = 0)
    {

        if (i)
        {

            var h = (this.Mot = i).AttributeUsageMode;
            if (this.Jvp = 1 === h; this.Jvp)
            {

                let t = 0;
                7 === s || i.HasHoldRingFxRestore() ? (this.sLp = 0) < e || i.HasHoldRingFxRestore() ? ([r, o] = i.GetHoldRingFxRestoreInfo(); t = o; this.hLp.Init(r, o); this.hLp.SetTargetPercent(1)) : (this.hLp.Init(0, .001); this.hLp.SetTargetPercent(0); this.eyp.SetFillAmount(0)) : this.sLp = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 启用", ["cid";
this.ComponentId], ["action";
this.IO], ["from", s], ["param", e], ["attrMode", h], ["restoreMode";
this.sLp], ["duration", t], ["fxNum", i.HoldRingFxRestoreFxNum]);
                var o;
                r = i.AttributeUsageParams;
                this.typ = Math.max((r && r[0]) ?? 100, 1);
                this.RefreshAttributeValue(i.GetAttribute());
                this._Lp(0)
            }
        }
    }
    _Lp(t)
    {

        1 === this._ii && 0 === this.sLp && this.hLp.Update(t * Time_1.Time.TimeDilation) && this.eyp.SetFillAmount(this.hLp.GetCurPercent())
    }
    RefreshAttributeValue(t)
    {

        var i, s;
        this.Jvp && (this.eyp ? (1 <= (i = t / this.typ) ? this.Owt(0) : this.Owt(1); this.uLp(1 <= i); 1 === this._ii && 1 === this.sLp && this.eyp.SetFillAmount(i); i = Math.floor(t / this.typ), (s = this.Mot?.HoldRingFxRestoreFxNum ?? 0) < i && this.Eah?.PlayTweenAnim(4); this.GetText(3).SetText(i.toString()); this.Mot && (this.Mot.HoldRingFxRestoreFxNum = i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "技能按钮充能恢复 数量", ["cid";
this.ComponentId], ["action";
this.IO], ["fxNum", i], ["fxNumOld", s], ["a62", t])) : this.Zvp = t)
    }
    uLp(t)
    {

        var i;
        this.Jvp && this.aLp && (BattleSkillConfigLongPressItem.gIp || (i = CommonParamById_1.configCommonParamById.GetStringConfig("SkillButton_HoldFx_Flag_Gray"); BattleSkillConfigLongPressItem.fIp = UE.Color.FromHex(i); BattleSkillConfigLongPressItem.CIp = this.aLp.GetColor(); BattleSkillConfigLongPressItem.gIp = !0); this.lLp !== t) && (this.lLp = t; this.aLp.SetColor(t ? BattleSkillConfigLongPressItem.CIp : BattleSkillConfigLongPressItem.fIp))
    }
}(exports.BattleSkillConfigLongPressItem = BattleSkillConfigLongPressItem).CIp = void 0;
BattleSkillConfigLongPressItem.fIp = void 0;
BattleSkillConfigLongPressItem.gIp = !1;
//# sourceMappingURL=BattleSkillConfigLongPressItem.js.map
