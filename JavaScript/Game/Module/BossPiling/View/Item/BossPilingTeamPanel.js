"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingTeamPanel = void 0;
const UE = require("ue"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    MultiTeamRoleSelectView_1 = require("../../../RoleSelect/MultiTeamRoleSelectView"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class BossPilingTeamPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LevelId = e, this.Layout = void 0, this.Element1 = void 0, this.Element2 = void 0, this.RoleData = [], this.Bqe = () => {
            var e = new BossPilingRoleItem;
            return e.OnClickedCb = this.RXf, e
        }, this.nG_ = (e, i) => {
            var t = ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(e);
            for (const s of i)
                if (0 !== s)
                    if (ConfigManager_1.ConfigManager.RoleConfig?.GetBaseRoleId(s) === t && e !== s) return !1;
            return !0
        }, this.RXf = (e, i) => {
            UiManager_1.UiManager.OpenView("MultiTeamRoleSelectView", this.RB_())
        }, this.yXu = () => {
            UiManager_1.UiManager.OpenView("MultiTeamRoleSelectView", this.RB_())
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
        this.Element1 = new BossPilingFetterItem, e.push(this.Element1.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), this.Element2 = new BossPilingFetterItem, e.push(this.Element2.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), await Promise.all(e), this.Layout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), this.Bqe)
    }
    OnStart() {
        var e = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.LevelId);
        0 < e.RecommendFetter.length ? (this.Element1?.SetUiActive(!0), this.Element1?.Refresh(e.RecommendFetter[0])) : this.Element1?.SetUiActive(!1), 1 < e.RecommendFetter.length ? (this.Element2?.SetUiActive(!0), this.Element2?.Refresh(e.RecommendFetter[1])) : this.Element2?.SetUiActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "BossPilingActivity_DungeonDetail13", e.RecommendLevel);
        e = ModelManager_1.ModelManager.BossPilingModel.GetActivityData().GetLevelInfo(this.LevelId);
        this.RoleData = [...e.SelectedRoleIds];
        for (let e = this.RoleData.length; e < 3; e++) this.RoleData.push(0);
        this.RefreshRoleList()
    }
    GetTeamListResult() {
        var e = [];
        for (const i of this.RoleData) 0 !== i && e.push(i);
        return e
    }
    RefreshRoleList() {
        this.Layout.RefreshByData(this.RoleData)
    }
    RB_() {
        var e, i = ModelManager_1.ModelManager.RoleModel.GetRoleList(),
            t = [],
            s = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.LevelId),
            s = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.InstIds[0]).FightFormationId,
            r = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(s);
        for (const h of i) 0 !== h.GetRoleId() && (e = MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(h, !1, r.RecommendFormation.includes(h.GetRoleId())), t.push(e));
        var a = [];
        for (const l of r.TrialRole) {
            var o = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfigByGroupId(l),
                o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o.Id);
            o && a.push(MultiTeamRoleSelectView_1.MultiTeamRoleGridData.Phrase(o, !1, !1))
        }
        var s = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushNormalRole", t),
            i = new Array,
            n = (0 < a.length && (n = MultiTeamRoleSelectView_1.MultiTeamRoleData.Phrase("BossRushTrailRole", a), i.push(n)), i.push(s), MultiTeamRoleSelectView_1.MultiTeamRoleSelectData.Phrase(5, 3, this.RoleData, () => {
                this.RefreshRoleList()
            }, void 0, i => {
                for (let e = 0; e < i.length; e++) {
                    var t = i[e];
                    this.RoleData[e] = t
                }
                this.RefreshRoleList()
            }, void 0, i));
        return n.IfCanSelectCheck = this.nG_, n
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
        var i, e = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(e);
        e && (i = UE.Color.FromHex(e.ElementColor), this.GetSprite(0).SetColor(i), this.SetTextureByPath(e.Icon5, this.GetTexture(1)))
    }
}
class BossPilingRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.RoleId = 0, this.OnClickedCb = void 0, this.k6C = Rotator_1.Rotator.Create(), this.jYe = () => {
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
    Refresh(e, i, t) {
        var s;
        this.RoleId = e, this.GetSprite(1)?.SetUIActive(0 === e), this.GetTexture(2)?.SetUIActive(0 !== e), 0 === e ? this.GetSprite(3)?.SetUIActive(!1) : (ConfigManager_1.ConfigManager.RoleConfig.IsTrialRole(e) ? this.SetRoleIcon("", this.GetTexture(2), e) : (s = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e), this.SetRoleIconByRoleIdOrSkinId("", this.GetTexture(2), e, s.GetRoleSkinId())), s = ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(e), this.GetSprite(3)?.SetUIActive(s), s && (s = ModelManager_1.ModelManager.RoleModel.GetRoleCurrentBranchIndex(e), this.k6C.Yaw = 0 === s ? 0 : 180, this.GetSprite(3)?.SetUIRelativeRotation(this.k6C.ToUeRotator())))
    }
}
//# sourceMappingURL=BossPilingTeamPanel.js.map