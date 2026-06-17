"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleWeeklyRogueButton = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    WeeklyRogueController_1 = require("../../../WeeklyRogue/WeeklyRogueController"),
    CombineKeyItem_1 = require("../KeyItem/CombineKeyItem"),
    FormationExtraButton_1 = require("./FormationExtraButton"),
    MAX_SMOOTH_TIME = 200,
    CLICK_CD = 500;
class BattleWeeklyRogueButton extends FormationExtraButton_1.FormationExtraButton {
    constructor() {
        super(...arguments), this.x8c = void 0, this.D8c = void 0, this.IsScoreEnable = !1, this.Tr1 = 0, this
            .oNu = void 0, this.edt = void 0, this.Nll = void 0, this.nel = !1, this.ael = 0, this.lel = 0, this
            .hel = 0, this.xte = 0, this._el = 0, this.yBn = void 0, this.SBn = void 0, this.IBn = void 0, this
            .TBn = void 0, this.nNu = !1, this.DP_ = !1, this.sNu = 0, this.aNu = void 0, this.Cdt =
            ResourceSystem_1.ResourceSystem.InvalidId, this.pHu = 0, this.oEc = () => {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc),
                    this.hNu(), this.SetVisible(!0)
            }, this.Vmu = (t, e) => {
                this.IsScoreEnable && this.IBn && this.uNu(t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "WeeklyRogue", 17, "周常肉鸽评分更新", ["scoreId", t], ["score", e]), this.oTn(e))
            }, this.lqt = () => {
                this.cNu()
            }, this.vHu = t => {
                this._Nu(t === Protocol_1.Aki.Protocol.qn1.Proto_Burst)
            }, this.bMe = (t, e) => {
                this.GetActive() && 0 === e && this.B8c()
            }, this.jYe = () => {
                this.B8c()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UINiagara]
        ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([8, UE.UIItem]), this
            .ComponentRegisterInfos.push([9, UE.UIItem])), this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        Info_1.Info.IsInTouch() || (t = this.GetItem(8), this.x8c = new CombineKeyItem_1.CombineKeyItem,
            await this.x8c.CreateByActorAsync(t.GetOwner()), this.x8c.SetUiActive(!1), t = this.GetItem(9),
            this.D8c = new CombineKeyItem_1.CombineKeyItem, await this.D8c.CreateByActorAsync(t.GetOwner()),
            this.D8c.SetUiActive(!1))
    }
    OnStart() {
        var t;
        super.OnStart(), Info_1.Info.IsInTouch() || (this.x8c?.RefreshAction(InputMappingsDefine_1
                .actionMappings.Link大招), this.D8c?.RefreshAction(InputMappingsDefine_1.actionMappings
                .Link大招), this.cNu()), this.oNu = this.GetTexture(1), this.edt = this.GetItem(5), this.Nll =
            new UE.Rotator(0, 0, 0), ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() && (t =
                0 !== ModelManager_1.ModelManager.WeeklyRogueModel.CurrentActivityId, (this.IsScoreEnable = t) ?
                this.hNu() : (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueCycleRefresh,
                    this.oEc), this.SetVisible(!1))), this.mNu(), this.uJu(), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.BattleScoreChanged, this.Vmu), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.InputControllerChange, this.lqt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnNewLinkStatusChanged, this.vHu), InputDistributeController_1
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.Link大招, this.bMe)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleScoreChanged, this.Vmu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNewLinkStatusChanged, this.vHu),
            InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1
                .actionMappings.Link大招, this.bMe), this.Cdt !== ResourceSystem_1.ResourceSystem.InvalidId && (
                ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Cdt), this.Cdt = ResourceSystem_1
                .ResourceSystem.InvalidId), super.OnBeforeDestroy()
    }
    hNu() {
        this.IsScoreEnable = !0, this.sNu = ModelManager_1.ModelManager.WeeklyRogueModel.GetArtifactBuffId(),
            0 !== this.sNu && (this.aNu = ConfigManager_1.ConfigManager.WeeklyRogueConfig
                .GetRogueWeeklyBuffPool(this.sNu));
        var t, e, i = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.CycleId,
            s = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleConfig()
            ?.LinkId;
        s ? (t = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkDataConfig(s)
            ?.BattleScoreId) ? (this.Tr1 = t, (e = (ModelManager_1.ModelManager.BattleScoreModel
                ?.GetScoreConfig(t, !0))
            ?.LevelGroupId) ? (this.yBn = ConfigManager_1.ConfigManager.BattleScoreConfig
            .GetBattleScoreActionConfigByGroupId(e), this.yBn && 0 < this.yBn.length ? this.rTn() :
            Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17, "周常肉鸽获取不到战斗评分等级配置", ["groupId",
                e
            ]), this.fNu(0), this.Kbe(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17,
                "周常肉鸽link按钮初始化成功", ["cycleId", i], ["linkId", s], ["scoreId", t], ["groupId", e], [
                    "artifactId", this.sNu
                ])) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17, "周常肉鸽获取不到战斗评分等级配置", [
            "cycleId", i
        ], ["linkId", s], ["scoreId", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17,
            "周常肉鸽获取不到战斗评分配置", ["cycleId", i], ["linkId", s]) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "WeeklyRogue", 17, "周常肉鸽获取不到link配置", ["cycleId", i])
    }
    Kbe() {
        const e = this.GetTexture(6);
        e.SetUIActive(!1);
        var t = this.aNu?.ButtonIcon;
        t ? this.Cdt = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture2D, t => {
            this.Cdt = ResourceSystem_1.ResourceSystem.InvalidId, t && (e.SetUIActive(!0), e.SetTexture(
                t))
        }, 103) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17, "[WeeklyRogue]神器图标路径为空", [
            "神器Id", this.sNu
        ])
    }
    rTn() {
        this.IBn = void 0, this.TBn = void 0;
        let t = MathUtils_1.MathUtils.Int32Max,
            e = 0;
        for (const s of this.yBn) {
            var i = s.Level;
            t > i && (t = i, this.IBn = s), e < i && (e = i, this.TBn = s)
        }
        this.xte = this.TBn?.LowerUpperLimits[0] ?? 0, this.xte <= 0 && Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("WeeklyRogue", 17, "周常肉鸽评分最大值不合法", ["MaxScore", this.xte])
    }
    uNu(t) {
        return this.Tr1 === t || 7 === (ModelManager_1.ModelManager.BattleScoreModel?.GetScoreConfig(t, !0))
            ?.Type
    }
    oTn(t) {
        t < this.IBn.LowerUpperLimits[0] ? this.SBn = void 0 : t >= this.TBn.LowerUpperLimits[1] ? this.SBn =
            this.TBn : this.SBn = this.IBn, this.nel = !!this.SBn, this.uel(t)
    }
    Tick(t) {
        this.nel && this.hel !== this.lel && this.GetActive() && (this._el = Math.min(MAX_SMOOTH_TIME, this
            ._el + t), t = this._el / MAX_SMOOTH_TIME, this.fNu(this.ael * (1 - t) + this.lel * t))
    }
    fNu(t) {
        this.hel = t, 0 < this.xte && (t = this.hel / this.xte, this.Nll.Yaw = -360 * t, this.edt
            ?.SetUIRelativeRotation(this.Nll), this.oNu?.SetFillAmount(t)), this.hB1(this.hel >= this.xte)
    }
    uel(t) {
        0 < t ? (this.ael = this.hel, this.lel = t, this._el = 0) : (this.ael = this.hel, this.lel = 0, this
            ._el = MAX_SMOOTH_TIME)
    }
    cNu() {
        this.x8c?.SetUiActive(Info_1.Info.IsInKeyBoard()), this.D8c?.SetUiActive(Info_1.Info.IsInGamepad())
    }
    B8c() {
        !this.DP_ || this.nNu || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17,
                "周常肉鸽按下link,发送请求给服务端"), Time_1.Time.Now < this.pHu) || WeeklyRogueController_1
            .WeeklyRogueController.Instance.RequestNewLinkBurst() && (this.pHu = Time_1.Time.Now + CLICK_CD)
    }
    hB1(t) {
        this.DP_ !== t && (this.DP_ = t, this.mNu(), this.uJu())
    }
    _Nu(t) {
        this.nNu !== t && (this.nNu = t, this.mNu(), this.uJu(), t && ControllerHolder_1.ControllerHolder
            .HudUnitController.TryCreateHud(8), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .WeeklyRogueBurstEnableChange, this.nNu))
    }
    mNu() {
        var t;
        Info_1.Info.IsInTouch() || (t = this.DP_ && !this.nNu, this.x8c.SetGray(!t), this.D8c.SetGray(!t))
    }
    uJu() {
        this.nNu ? (this.GetTexture(2)
            ?.SetUIActive(!0), this.GetTexture(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetUiNiagara(7)
            ?.SetUIActive(!1), this.GetTexture(1)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!1)) : this.DP_ ? (this.GetTexture(2)
            ?.SetUIActive(!1), this.GetTexture(3)
            ?.SetUIActive(!0), this.GetItem(4)
            ?.SetUIActive(!0), this.GetUiNiagara(7)
            ?.SetUIActive(!0), this.GetTexture(1)
            ?.SetUIActive(!0), this.GetItem(5)
            ?.SetUIActive(!1)) : (this.GetTexture(2)
            ?.SetUIActive(!0), this.GetTexture(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetUiNiagara(7)
            ?.SetUIActive(!1), this.GetTexture(1)
            ?.SetUIActive(!0), this.GetItem(5)
            ?.SetUIActive(!0))
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e = this.GetButton(0)
            ?.GetRootComponent();
        return e ? [e, e] : void 0
    }
}
exports.BattleWeeklyRogueButton = BattleWeeklyRogueButton;
//# sourceMappingURL=BattleWeeklyRogueButton.js.map
