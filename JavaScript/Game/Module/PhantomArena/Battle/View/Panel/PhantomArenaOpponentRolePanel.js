"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaOpponentRolePanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    PhantomArenaRoleHpTween_1 = require("../../Area/Hand/PhantomArenaRoleHpTween"),
    PhantomArenaFieldItem_1 = require("../Field/PhantomArenaFieldItem"),
    PhantomArenaRoleItem_1 = require("./PhantomArenaRoleItem"),
    PhantomArenaSkillItem_1 = require("./PhantomArenaSkillItem");
class PhantomArenaOpponentRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ParentArea = void 0, this.RoleItem = void 0, this.SkillItem = void 0, this
            .GamepadSkillItem = void 0, this.GamepadFieldItem = void 0, this.RoleHpTween = void 0, this.nHm = (
                e, t) => {
                this.ParentArea.ViewProxy.FieldPointerEnter(e, t, !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async InitGamepadFieldItem() {
        ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb || Info_1.Info.IsInTouch() ? this.GetItem(
                2)
            .SetUIActive(!1) : (this.GamepadFieldItem = new PhantomArenaFieldItem_1.PhantomArenaFieldItem, this
                .GamepadFieldItem.SetPointerEnterCallback(this.nHm), this.GamepadFieldItem
                .SetPointerExitCallback(this.ParentArea.ViewProxy.FieldPointerExit), await this.GamepadFieldItem
                .CreateByActorAsync(this.GetItem(2)
                    .GetOwner()))
    }
    async CreateSkillItem(e) {
        this.SkillItem = new PhantomArenaSkillItem_1.PhantomArenaSkill, this.SkillItem.ViewProxy = this
            .ParentArea.ViewProxy, this.ParentArea.ViewProxy.CanvasManager.AddAreaCanvas(this.SkillItem), Info_1
            .Info.IsInGamepad() ? await this.SkillItem.CreateByActorAsync(this.GetItem(3)
                .GetOwner()) : await this.SkillItem.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.SkillItem.Refresh(e)
    }
    async CreateGamepadSkillItem(e) {
        Info_1.Info.IsInTouch() ? this.GetItem(1)
            ?.SetUIActive(!1) : (this.GamepadSkillItem = new PhantomArenaSkillItem_1.PhantomArenaSkill, this
                .GamepadSkillItem.ViewProxy = this.ParentArea.ViewProxy, this.ParentArea.ViewProxy.CanvasManager
                .AddAreaCanvas(this.GamepadSkillItem), Info_1.Info.IsInGamepad() ? await this.GamepadSkillItem
                .CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner()) : await this.GamepadSkillItem.CreateByActorAsync(this.GetItem(1)
                    .GetOwner()), this.GamepadSkillItem.Refresh(e))
    }
    async InitSkillItem() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.ChallengeId,
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallenge(e),
            i = [];
        for (let e = 0; e < t.NpcChallengeSkillId.length; e++) {
            var a = {
                IsOwn: !1,
                SkillId: t.NpcChallengeSkillId[e],
                IsPassive: !0,
                Icon: t.NpcSkillIconList[e],
                SkillName: t.NpcSkillNameList[e],
                SkillDesc: t.NpcSkillDescList[e],
                SkillDescParams: t.NpcSkillDescParamsList[e]?.ArrayString ?? [],
                CostConsume: 0
            };
            i.push(a)
        }
        i.length <= 0 ? (this.GetItem(3)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!1)) : await Promise.all([this.CreateSkillItem(i[0]), this.CreateGamepadSkillItem(
            i[0])])
    }
    async nFe() {
        this.RoleItem = new PhantomArenaRoleItem_1.PhantomArenaRoleItem, this.RoleItem.IsOwn = !1, this.RoleItem
            .RegisterViewProxy(this.ParentArea.ViewProxy), await this.RoleItem.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner());
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.ChallengeId,
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleChallengeConfig(e);
        this.RoleItem.RefreshHeadIcon(e.NpcHead), this.RoleItem.SetBarActive(!1), this.R0u(), this.RefreshTask()
    }
    async Avu() {
        this.RoleHpTween = new PhantomArenaRoleHpTween_1.PhantomArenaRoleHpTween, await this.RoleHpTween
            .InitCurveDamage()
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.nFe(), this.InitSkillItem(), this.InitGamepadFieldItem(), this.Avu()])
    }
    OnStart() {
        this.RoleHpTween.SetRoleItem(this.RoleItem), this.RoleItem.SetBarActive(!0)
    }
    OnBeforeDestroy() {
        this.RoleHpTween.Clear()
    }
    R0u() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleLife),
            t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleMaxLife);
        ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.SetPrevShowLife(e), this.RoleItem
            .RefreshLifeNum(e, t)
    }
    RefreshAll(e) {
        e ? this.R0u() : (this.RefreshShieldNum(), this.TryDoLifeChangeShow()), this.RefreshTask()
    }
    RefreshLifeNumWithEffect() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleLife),
            t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleMaxLife);
        ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.SetPrevShowLife(e), this.RoleItem
            .PlayHpEffect(e), this.RoleItem.RefreshLifeNum(e, t)
    }
    TryDoLifeChangeShow() {
        const e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.PrevShowLife,
            t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleLife);
        if (e !== t) {
            const i = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(
                Protocol_1.Aki.Protocol.qC1.Proto_PhantomBattleMaxLife);
            ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.SetPrevShowLife(t), TimerSystem_1
                .GameplayTimerSystem.Delay(() => {
                    this.RoleHpTween.PlayHpTween(e, t, i), e > t && this.RoleItem.PlayHitAnim()
                }, 300)
        }
    }
    PlayHpTween() {
        var e, t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.PrevShowLife,
            i = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(Protocol_1
                .Aki.Protocol.qC1.Proto_PhantomBattleLife);
        t !== i && (e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleStatusValue(
                Protocol_1.Aki.Protocol.qC1.Proto_PhantomBattleMaxLife), ModelManager_1.ModelManager
            .PhantomArenaBattleModel.OpponentData.SetPrevShowLife(i), this.RoleHpTween.PlayHpTween(t, i, e))
    }
    RefreshShieldNum() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleBattleAttr(Protocol_1
            .Aki.Protocol.GC1.Proto_Defence);
        this.RoleItem.RefreshShieldNum(e)
    }
    RefreshTask() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.TaskData;
        !e || e.IsAllFinish ? this.RoleItem.SetPhantomBtnActive(!1) : (this.RoleItem.SetPhantomBtnActive(!0),
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e
                .TaskCardConfigId), this.RoleItem.RefreshMonsterIcon(e.TaskBg))
    }
    async PlayBeHitEffect(e) {
        this.PlayHpTween(), await this.RoleItem.PlayBeHitEffect(e)
    }
    RegisterBattleArea(e) {
        this.ParentArea = e
    }
    SwitchFieldState(e) {
        this.GamepadFieldItem?.SetFieldItemActive(e)
    }
    RefreshSkillState() {
        this.SkillItem?.SetActive(!Info_1.Info.IsInGamepad()), this.GamepadSkillItem?.SetActive(Info_1.Info
            .IsInGamepad())
    }
    RefreshField() {
        this.GamepadFieldItem?.Refresh(ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData
            .FieldData)
    }
    GetRoleRootItem() {
        return this.RoleItem.GetRootItem()
    }
}
exports.PhantomArenaOpponentRolePanel = PhantomArenaOpponentRolePanel;
//# sourceMappingURL=PhantomArenaOpponentRolePanel.js.map
