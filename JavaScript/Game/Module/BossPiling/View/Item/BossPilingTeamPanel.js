"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingTeamPanel = void 0;
const UE = require("ue"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    MultiTeamRoleSelectView_1 = require("../../../RoleSelect/MultiTeamRoleSelectView"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class BossPilingTeamPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LevelId = e, this.Layout = void 0, this.Element1 = void 0, this.Element2 = void 0, this
            .RoleData = [], this.TagChangeRoleSet = new Set, this.TagData = [], this.Bqe = () => {
                var e = new BossPilingRoleItem;
                return e.OnClickedCb = this.RXf, e
            }, this.nG_ = (e, t) => {
                var i = ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(e);
                for (const s of t)
                    if (0 !== s)
                        if (ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(s) === i && e !== s)
                        return ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                                "BossRushSameFormation"), !1;
                return !0
            }, this.RXf = (e, t) => {
                UiManager_1.UiManager.OpenView("MultiTeamRoleSelectView", this.RB_())
            }, this.yXu = () => {
                UiManager_1.UiManager.OpenView("MultiTeamRoleSelectView", this.RB_())
            }, this.Ylo = () => {
                for (let e = 0; e < this.RoleData.length; e++) {
                    var t, i = this.RoleData[e];
                    ModelManager_1.ModelManager.RoleModel.IsMainRole(i) && (t = ModelManager_1.ModelManager
                        .RoleModel.GetCurSelectMainRoleId()) !== i && void 0 !== t && (this.RoleData[e] = t)
                }
                this.RefreshRoleList()
            }, this.l$p = e => {
                this.TagChangeRoleSet.add(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.yXu]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Element1 = new BossPilingFetterItem, e.push(this.Element1.CreateThenShowByActorAsync(this.GetItem(
                3)
            .GetOwner())), this.Element2 = new BossPilingFetterItem, e.push(this.Element2
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())), await Promise.all(e), this.Layout = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(5), this.Bqe)
    }
    OnStart() {
        var e = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.LevelId);
        0 < e.RecommendFetter.length ? (this.Element1?.SetUiActive(!0), this.Element1?.Refresh(e
                .RecommendFetter[0])) : this.Element1?.SetUiActive(!1), 1 < e.RecommendFetter.length ? (this
                .Element2?.SetUiActive(!0), this.Element2?.Refresh(e.RecommendFetter[1])) : this.Element2
            ?.SetUiActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "BossPilingActivity_DungeonDetail13", e.RecommendLevel);
        e = ModelManager_1.ModelManager.BossPilingModel.GetActivityData()
            .GetLevelInfo(this.LevelId);
        this.RoleData = [...e.SelectedRoleIds];
        for (let e = this.RoleData.length; e < 3; e++) this.RoleData.push(0);
        this.TagData = [...e.SelectedTagBranchIds];
        for (let e = this.RoleData.length; e < 3; e++) this.TagData.push(0);
        this.RefreshRoleList(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleChangeEnd, this
            .Ylo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnRoleSkillBranchInGamePlayChanged, this.l$p)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleChangeEnd, this.Ylo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.l$p)
    }
    GetTeamListResult() {
        return [this.RoleData, this.TagData]
    }
    RefreshRoleList() {
        var t = [];
        for (let e = 0; e < this.RoleData.length; e++) {
            var i = {
                RoleId: this.RoleData[e],
                TagId: this.TagData[e]
            };
            t.push(i)
        }
        this.Layout.RefreshByData(t)
    }
    RB_() {
        var e, t = ModelManager_1.ModelManager.RoleModel.GetRoleList(),
            i = [],
            s = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.LevelId),
            s = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.InstIds[0])
            .FightFormationId,
            r = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(s);
        for (const h of t) 0 !== h.GetRoleId() && (e = MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(h,
            !1, r.RecommendFormation.includes(h.GetRoleId())), i.push(e));
        var a = [];
        for (const l of r.TrialRole) {
            var o = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(l),
                o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o.Id);
            o && a.push(MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(o, !1, !1))
        }
        var s = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushNormalRole", i),
            t = new Array,
            n = (0 < a.length && (n = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushTrailRole",
                a), t.push(n)), t.push(s), MultiTeamRoleSelectView_1.MultiTeamRoleSelectData.Phrase(5, 3,
                this.RoleData, () => {
                    for (let e = 0; e < this.RoleData.length; e++) {
                        var t, i = this.RoleData[e];
                        this.TagChangeRoleSet.has(i) && (this.TagData[e] = ModelManager_1.ModelManager
                                .RoleModel.GetRoleSkillBranchIdInCurrentGamePlay(i)), ModelManager_1
                            .ModelManager.RoleModel.IsMainRole(i) && (t = ModelManager_1.ModelManager
                                .RoleModel.GetCurSelectMainRoleId()) !== i && void 0 !== t && (this
                                .RoleData[e] = t)
                    }
                    this.RefreshRoleList()
                }, void 0, (t, i) => {
                    for (let e = 0; e < t.length; e++) this.RoleData[e] = t[e], this.TagData[e] = i[e];
                    this.RefreshRoleList()
                }, void 0, t)),
            s = (n.IfCanSelectCheck = this.nG_, MultiTeamRoleSelectView_1.MultiTeamTagDataItem.Phrase(this
                .TagData, "BossPiling"));
        return n.SetMultiTeamTagData(s), this.TagChangeRoleSet.clear(), n
    }
}
exports.BossPilingTeamPanel = BossPilingTeamPanel;
class BossPilingFetterItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    Refresh(e) {
        var t, e = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(e);
        e && (t = UE.Color.FromHex(e.ElementColor), this.GetSprite(0)
            .SetColor(t), this.SetTextureByPath(e.Icon5, this.GetTexture(1)))
    }
}
class BossPilingRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RoleId = 0, this.OnClickedCb = void 0, this.R$C = Rotator_1.Rotator.Create(),
            this.jYe = () => {
                this.OnClickedCb && this.OnClickedCb(this.RoleId, this.GridIndex)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.jYe]
        ]
    }
    Refresh(e, t, i) {
        var s;
        this.RoleId = e.RoleId, this.GetSprite(1)
            ?.SetUIActive(0 === this.RoleId), this.GetTexture(2)
            ?.SetUIActive(0 !== this.RoleId), 0 === this.RoleId ? this.GetSprite(3)
            ?.SetUIActive(!1) : (ConfigManager_1.ConfigManager.RoleConfig.IsTrialRole(this.RoleId) ? this
                .SetRoleIcon("", this.GetTexture(2), this.RoleId) : (s = ModelManager_1.ModelManager.RoleModel
                    .GetRoleDataById(this.RoleId), this.SetRoleIconByRoleIdOrSkinId("", this.GetTexture(2), this
                        .RoleId, s.GetRoleSkinId())), s = ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(
                    this.RoleId), this.GetSprite(3)
                ?.SetUIActive(s), s && (s = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(this
                        .RoleId, e.TagId), this.R$C.Yaw = 0 === s ? 0 : 180, this.GetSprite(3)
                    ?.SetUIRelativeRotation(this.R$C.ToUeRotator())))
    }
}
//# sourceMappingURL=BossPilingTeamPanel.js.map
