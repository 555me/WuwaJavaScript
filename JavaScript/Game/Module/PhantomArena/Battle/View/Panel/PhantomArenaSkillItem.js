"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaSkill = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    PhantomArenaSkillInteractFactory_1 = require("../../SkillInteract/PhantomArenaSkillInteractFactory");
class PhantomArenaSkill extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Bmo = void 0, this.zX1 = !1, this.ViewProxy = void 0, this.Sequence = void 0,
            this.btu = () => {
                this.ViewProxy.ShowSkillTips(this.Bmo, this.GetItem(4))
            }, this.Rtu = () => {
                this.ViewProxy.HideSkillTips()
            }, this.eTt = () => {
                var e;
                this.ViewProxy.InCantDragState() || this.Bmo.IsPassive || this.ViewProxy.GuideManager
                    .CheckInGuideAndShowTips() || (e = (this.Bmo.IsOwn ? ModelManager_1.ModelManager
                            .PhantomArenaBattleModel.OwnData : ModelManager_1.ModelManager
                            .PhantomArenaBattleModel.OpponentData)
                        .GetBattleStatusValue(Protocol_1.Aki.Protocol.qC1.Proto_PhantomBattleCostPoint),
                        ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleSkillConfig(this.Bmo
                            .SkillId)
                        .CostConsume > e ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                            "PhantomBattle_1063") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                            "使用角色技能", ["技能", this.Bmo.SkillId]), this.OnHandleRoleSkillClick()))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.eTt]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        var e = this.GetButton(2);
        e.OnPointEnterCallBack.Bind(this.btu), e.OnPointExitCallBack.Bind(this.Rtu), this.ViewProxy
            .BanButtonClickModule.RegisterButton(this.GetButton(2))
    }
    async OnHandleRoleSkillClick() {
        this.ViewProxy.RegisterCantDragReason(4);
        try {
            var e;
            await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                .RequestPhantomBattleCardRoleTargetInfo(this.Bmo.SkillId) ? (e = {
                    SkillId: this.Bmo.SkillId,
                    CloseCallback: () => {
                        this.ExecuteBuffEffect()
                            .finally(() => {
                                this.ViewProxy.UnRegisterCantDragReason(4)
                            })
                    }
                }, UiManager_1.UiManager.OpenView("PhantomArenaRoleCutInView", e)) : this.ViewProxy
                .UnRegisterCantDragReason(4)
        } catch {
            this.ViewProxy.UnRegisterCantDragReason(4), Log_1.Log.CheckError() && Log_1.Log.Error(
                "PhantomArena", 10, "使用角色技能", ["技能", this.Bmo.SkillId])
        }
    }
    async ExecuteBuffEffect() {
        var e = ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.RoleSkillTriggerInfo;
        e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "执行角色技能", ["技能", this.Bmo.SkillId]),
            await PhantomArenaSkillInteractFactory_1.PhantomArenaSkillInteractFactory.GetSkillInteract(e
                .InteractType)
            .Execute(this.ViewProxy, this)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10,
            "角色技能触发信息不存在")
    }
    bwc() {
        this.GetText(1)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1), this.SetTextureByPath(this.Bmo.Icon, this.GetTexture(0))
    }
    pj1() {
        this.GetText(1)
            .SetUIActive(!0), this.GetItem(3)
            .SetUIActive(!0), this.SetTextureByPath(this.Bmo.Icon, this.GetTexture(0)), this.GetText(1)
            .SetText(this.Bmo.CostConsume.toString())
    }
    Refresh(e) {
        (this.Bmo = e)
        .IsPassive ? this.bwc() : this.pj1(), this.RefreshSkillEffect()
    }
    RefreshSkillEffect() {
        var e;
        this.Bmo && !this.Bmo.IsPassive && (e = ModelManager_1.ModelManager.PhantomArenaBattleModel
            .CheckSkillEnoughCost(this.Bmo.SkillId)) !== this.zX1 && (e ? (this.Sequence.StopSequenceByKey(
                "Use", !1, !0), this.Sequence.PlaySequencePurely("Activate")) : (this.Sequence
                .StopSequenceByKey("Activate", !1, !0), this.Sequence.PlaySequencePurely("Use")), this.zX1 =
            e)
    }
    CheckCanvasSortOrder(e, t) {
        return !!e.includes(2) && t.DataId === this.Bmo.SkillId
    }
    HandleSortOrder() {
        this.RootItem.GetRenderCanvas()
            .SetSortOrderNew(2)
    }
    CancelSortOrder() {
        this.RootItem.GetRenderCanvas()
            .SetSortOrderNew(0)
    }
    GetData() {
        return ModelManager_1.ModelManager.PhantomArenaBattleModel.BuffEffectData.RoleSkillTriggerInfo
    }
}
exports.PhantomArenaSkill = PhantomArenaSkill;
//# sourceMappingURL=PhantomArenaSkillItem.js.map
