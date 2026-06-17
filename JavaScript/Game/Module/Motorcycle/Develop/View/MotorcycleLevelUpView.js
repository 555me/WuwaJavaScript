"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleLevelUpView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    EffectUtil_1 = require("../../../../Utils/EffectUtil"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
class MotorcycleLevelUpView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.rvi = 0, this.WMt = !1, this.KMt = !1, this.QMt = !1, this.rEt = !1, this
            .XMt = 0, this.$Mt = 0, this.YMt = 0, this.JMt = 0, this.zMt = 0, this.Wft = 0, this.nvi = !1, this
            .ZMt = void 0, this.Xtl = !1, this.eEt = CommonParamById_1.configCommonParamById.GetIntConfig(
                "ExpDisplayTime"), this.cce = Rotator_1.Rotator.Create(), this.iEt = t => {
                this.XMt += this.zMt * t, this.XMt >= this.YMt && (this.XMt = this.YMt, TimerSystem_1
                    .GameplayTimerSystem.Remove(this.ZMt), this.Ytl()), this.oEt()
            }, this.AMe = () => {
                this.svi()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCacheData();
        ModelManager_1.ModelManager.MotorcycleDevelopModel.ClearCacheData(), this.WMt = t.CurLevel > t.PreLevel,
            this.KMt = t.AddExp, this.QMt = !1, this.rEt = !1, this.Wft = t.CurLevel, this.nvi = !this.WMt, this
            .GetText(0)
            .SetText((this.KMt ? t.PreLevel : t.CurLevel)
                .toString()), this.XMt = this.KMt ? t.PreExp : t.CurExp, this.JMt = ConfigManager_1
            .ConfigManager.MotorConfig.GetMotorLevelConfig(t.CurLevel)
            .Exp;
        let e = 0;
        e = 1 === t.PreLevel ? this.JMt : ConfigManager_1.ConfigManager.MotorConfig.GetMotorLevelConfig(t
                .PreLevel)
            .Exp, this.$Mt = this.KMt ? e : this.JMt, this.YMt = this.WMt ? t.CurExp + this.$Mt : t.CurExp, this
            .zMt = (this.YMt - this.XMt) / this.eEt, this.GetItem(3)
            .SetUIActive(!0), this.GetItem(4)
            .SetUIActive(!1), this.oEt(), this.WMt && this.UiViewSequence.AddSequenceFinishEvent("LevelUp",
            () => {
                    this.nvi = !0, this.Ytl()
                })
    }
    Ytl() {
        this.nvi && this.XMt >= this.YMt && this.svi()
    }
    svi() {
        this.Xtl || (this.Xtl = !0, this.CloseMe())
    }
    OnBeforeShow() {
        this.WMt && this.avi()
    }
    OnAfterShow() {
        this.KMt && (this.ZMt = TimerSystem_1.GameplayTimerSystem.Forever(this.iEt, TimerSystem_1.MIN_TIME))
    }
    get lvi() {
        return this.WMt && this.XMt >= this.$Mt
    }
    oEt() {
        this.ZMt && !this.rEt && this.lvi && (this.rEt = !0, this.GetText(0)
            .SetText(this.Wft.toString()), this.GetItem(3)
            .SetUIActive(!1), this.GetItem(4)
            .SetUIActive(!0), this.UiViewSequence?.PlaySequence("LevelUp"));
        var t = this.rEt ? this.XMt - this.$Mt : this.XMt,
            e = this.rEt ? this.JMt : this.$Mt;
        this.GetTexture(1)
            .SetFillAmount(t / e), this.cce.Yaw = t / e * -360, this.GetItem(2)
            .SetUIRelativeRotation(this.cce.ToUeRotator()), this.ZMt && e < t && !this.QMt && (this.QMt = !0)
    }
    OnBeforeDestroy() {
        this.ZMt && TimerSystem_1.GameplayTimerSystem.Has(this.ZMt) && TimerSystem_1.GameplayTimerSystem.Remove(
            this.ZMt), this._vi()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, this.AMe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.AMe)
    }
    avi() {
        var t, e, i, s;
        Global_1.Global.BaseCharacter && (t = EffectUtil_1.EffectUtil.GetEffectPath("WorldLevelUpEffect")) &&
            0 !== t.length && (e = (i = Global_1.Global.BaseCharacter)
                .D_GetTransform(), i = i.CapsuleComponent.CapsuleHalfHeight, (s = e.GetLocation())
                .Z -= i, e.SetLocation(s), EffectSystem_1.EffectSystem.IsValid(this.rvi) || (this.rvi =
                    EffectSystem_1.EffectSystem.SpawnUnloopedEffect(GlobalData_1.GlobalData.World, e, t,
                        "[MotorcycleLevelUpView.PlayLevelUpEffect]"), EffectSystem_1.EffectSystem.IsValid(this
                        .rvi)) || (this.rvi = 0))
    }
    _vi() {
        EffectSystem_1.EffectSystem.IsValid(this.rvi) && (EffectSystem_1.EffectSystem.StopEffectById(this.rvi,
            "[MotorcycleLevelUpView.RecycleEffect]", !0), this.rvi = 0)
    }
}
exports.MotorcycleLevelUpView = MotorcycleLevelUpView;
//# sourceMappingURL=MotorcycleLevelUpView.js.map
