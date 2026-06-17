"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.RoleSkillBranchPopViewRoleItem = exports.RoleSkillBranchPopView = exports.RoleSkillBranchPopViewParams =
    void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoleController_1 = require("../RoleController"),
    CommonRoleSkillBranchSwitchItem_1 = require("./CommonRoleSkillBranchSwitchItem"),
    teamTabTextKey = ["GhostShipTeamName_Text1", "GhostShipTeamName_Text2"];
class RoleSkillBranchPopViewParams {
    constructor() {
        this.TeamTabs = [], this.PreferredTabIndex = void 0
    }
    Load(e) {
        e = e.map((e, t) => {
            return {
                TeamIndex: t,
                TeamData: e.filter(e => 0 < e)
                    .map(e => {
                        return [e, ModelManager_1.ModelManager.RoleModel
                            .GetRoleSkillBranchIndexInCurrentGamePlay(e)
                        ]
                    })
            }
        });
        this.TeamTabs = e
    }
}
exports.RoleSkillBranchPopViewParams = RoleSkillBranchPopViewParams;
class RoleSkillBranchPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.tFe = void 0, this.B7t = void 0, this.pua = [], this.vua = [], this.uyi =
        () => new RoleSkillBranchPopViewRoleItem, this.hBC = () => {
                var e = new TeamTabItem;
                return e.SelectHandler = this.lBC, e
            }, this.lBC = e => {
                this.XN(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.uyi, this.GetItem(2)
            .GetOwner()), this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this
            .hBC, this.GetItem(5)
            .GetOwner());
        var t = this.OpenParam;
        if (t) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 95, "[玩法技能分支] 打开分支弹窗", ["PreferredTabIndex",
                    t.PreferredTabIndex
                ], ["TabData", t.TeamTabs]), this.pua = t.TeamTabs.filter(e => 0 < e.TeamData.length)
                .map(e => e.TeamData.map(([e, t]) => {
                    var i = new RoleData;
                    return i.RoleId = e, i.SkillBranchIndex = t, i
                })), this.vua = t.TeamTabs.filter(e => 0 < e.TeamData.length)
                .map(e => e.TeamIndex);
            let e = 0;
            1 < this.vua.length && (e = t.PreferredTabIndex ?? 0), this.B7t?.RefreshByData(this.vua, () => {
                    this.XN(e)
                }), this.GetItem(3)
                .SetUIActive(1 === this.vua.length), this.GetItem(6)
                .SetUIActive(1 < this.vua.length), this.GetHorizontalLayout(4)
                .RootUIComp.SetUIActive(1 < this.vua.length)
        }
    }
    XN(t, e = !0) {
        for (let e = 0; e < this.pua.length; e++) {
            var i = this.B7t?.GetLayoutItemByIndex(e);
            i && i.SetIsSelected(e === t)
        }
        e && this.tFe?.RefreshByData(this.pua[t])
    }
}
exports.RoleSkillBranchPopView = RoleSkillBranchPopView;
class RoleData {
    constructor() {
        this.RoleId = 0, this.SkillBranchIndex = -1
    }
}
class RoleSkillBranchPopViewRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.dFe = 0, this._BC = void 0, this.iBC = e => {
            e = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, e), e =
                ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(e);
            return e ? e.Icon : ""
        }, this.tBC = e => {
            var e = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, e),
                t = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(e);
            t && (RoleController_1.RoleController.ModifyRoleSkillBranchInCurrentGamePlay(this.dFe, e), e =
                this.GetText(3), LguiUtil_1.LguiUtil.SetLocalTextNew(e, t.Name))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this._BC = new SkillBranchItem, this._BC.SwitchBranchHandler = this.tBC, await this._BC
            .CreateByActorAsync(this.GetItem(7)
                .GetOwner()), this._BC.SetUiActive(!0)
    }
    Refresh(e, t, i) {
        this.dFe = e.RoleId;
        const s = this.GetItem(1),
            r = (s.SetAlpha(0), this.GetSpine(2));
        if (r.SetActive(0 < this.dFe), this.dFe <= 0) s.SetAlpha(0);
        else {
            var e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(e.RoleId)
                .ItemId,
                e = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e),
                o = e.FormationSpineAtlas,
                a = e.FormationSpineSkeletonData;
            const h = e.SpineParam;
            this.SetSpineAssetByPath(o, a, r)
                .then(() => {
                    r.SetAnimation(0, "idle", !0), s.SetAlpha(1), s.SetAnchorOffsetX(h[0]), s
                        .SetAnchorOffsetY(h[1]), s.SetUIItemScale(new UE.Vector(h[2], h[2], h[2]))
                });
            var e = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(this.dFe),
                o = -1 < e;
            this.GetItem(5)
                ?.SetUIActive(!o), this.GetItem(4)
                ?.SetUIActive(o), o && (this._BC?.SetActiveBranchIndex(e), this._BC?.RefreshIcon(this.iBC), a =
                    ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, e), o =
                    ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(a)) && (e = this.GetText(
                    3), LguiUtil_1.LguiUtil.SetLocalTextNew(e, o.Name))
        }
    }
}
exports.RoleSkillBranchPopViewRoleItem = RoleSkillBranchPopViewRoleItem;
class TeamTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SelectHandler = void 0, this.Yai = e => {
            1 === e && this.SelectHandler?.(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Yai]
        ]
    }
    SetIsSelected(e) {
        this.GetExtendToggle(0)
            .SetToggleState(e ? 1 : 0)
    }
    Refresh(e) {
        var t = this.GetText(1),
            e = teamTabTextKey[e];
        e && LguiUtil_1.LguiUtil.SetLocalTextNew(t, e)
    }
}
class SkillBranchItem extends CommonRoleSkillBranchSwitchItem_1.CommonRoleSkillBranchSwitchItem {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnToggleStateChange]
        ]
    }
    CollectBranchItems() {
        var e = [];
        return e.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(2), e => {
            this.GetItem(3)
                .SetUIActive(e), this.uBC(e)
        })), e.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(4),
        e => {
            this.GetItem(5)
                .SetUIActive(e)
        })), e
    }
    GetBranchToggle() {
        return this.GetExtendToggle(0)
    }
    uBC(e) {
        e = UE.Rotator.MakeFromEuler(new UE.Vector(0, e ? 0 : 180, 0));
        this.GetItem(1)
            .SetUIRelativeRotation(e)
    }
}
//# sourceMappingURL=FormationRoleSkillBranchPopView.js.map
