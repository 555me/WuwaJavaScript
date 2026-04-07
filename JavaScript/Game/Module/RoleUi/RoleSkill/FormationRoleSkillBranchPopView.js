"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillBranchPopViewRoleItem = exports.RoleSkillBranchPopView = exports.RoleSkillBranchPopViewParams = void 0;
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
        this.TeamTabs = []
    }
    Load(t) {
        t = t.map((t, e) => {
            return {
                TeamIndex: e,
                TeamData: t.filter(t => 0 < t).map(t => {
                    return [t, ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(t)]
                })
            }
        });
        this.TeamTabs = t
    }
}
exports.RoleSkillBranchPopViewParams = RoleSkillBranchPopViewParams;
class RoleSkillBranchPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.tFe = void 0, this.B7t = void 0, this.pua = [], this.vua = [], this.uyi = () => new RoleSkillBranchPopViewRoleItem, this.oAC = () => {
            var t = new TeamTabItem;
            return t.SelectHandler = this.nAC, t
        }, this.nAC = t => {
            this.XN(t)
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
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 95, "OnStart"), this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.uyi, this.GetItem(2).GetOwner()), this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.oAC, this.GetItem(5).GetOwner());
        var t = this.OpenParam;
        t && (this.pua = t.TeamTabs.filter(t => 0 < t.TeamData.length).map(t => t.TeamData.map(([t, e]) => {
            var i = new RoleData;
            return i.RoleId = t, i.SkillBranchIndex = e, i
        })), this.vua = t.TeamTabs.filter(t => 0 < t.TeamData.length).map(t => t.TeamIndex), this.B7t?.RefreshByData(this.vua, () => {
            this.XN(0)
        }), this.GetItem(3).SetUIActive(1 === this.vua.length), this.GetItem(6).SetUIActive(1 < this.vua.length), this.GetHorizontalLayout(4).RootUIComp.SetUIActive(1 < this.vua.length))
    }
    XN(e, t = !0) {
        for (let t = 0; t < this.pua.length; t++) {
            var i = this.B7t?.GetLayoutItemByIndex(t);
            i && i.SetIsSelected(t === e)
        }
        t && this.tFe?.RefreshByData(this.pua[e])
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
        super(...arguments), this.dFe = 0, this.sAC = void 0, this.JPC = t => {
            t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, t), t = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(t);
            return t ? t.Icon : ""
        }, this.zPC = t => {
            var t = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, t),
                e = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(t);
            e && (RoleController_1.RoleController.ModifyRoleSkillBranchInCurrentGamePlay(this.dFe, t), t = this.GetText(3), LguiUtil_1.LguiUtil.SetLocalTextNew(t, e.Name))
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
        this.sAC = new SkillBranchItem, this.sAC.SwitchBranchHandler = this.zPC, await this.sAC.CreateByActorAsync(this.GetItem(7).GetOwner()), this.sAC.SetUiActive(!0)
    }
    Refresh(t, e, i) {
        this.dFe = t.RoleId;
        const s = this.GetItem(1),
            r = (s.SetAlpha(0), this.GetSpine(2));
        if (r.SetActive(0 < this.dFe), this.dFe <= 0) s.SetAlpha(0);
        else {
            var o = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(t.RoleId).ItemId,
                o = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(o),
                h = o.FormationSpineAtlas,
                a = o.FormationSpineSkeletonData;
            const n = o.SpineParam;
            this.SetSpineAssetByPath(h, a, r).then(() => {
                r.SetAnimation(0, "idle", !0), s.SetAlpha(1), s.SetAnchorOffsetX(n[0]), s.SetAnchorOffsetY(n[1]), s.SetUIItemScale(new UE.Vector(n[2], n[2], n[2]))
            });
            o = -1 < t.SkillBranchIndex;
            this.GetItem(5)?.SetUIActive(!o), this.GetItem(4)?.SetUIActive(o), o && (this.sAC?.SetActiveBranchIndex(t.SkillBranchIndex), this.sAC?.RefreshIcon(this.JPC), h = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.dFe, t.SkillBranchIndex), a = ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(h)) && (o = this.GetText(3), LguiUtil_1.LguiUtil.SetLocalTextNew(o, a.Name))
        }
    }
}
exports.RoleSkillBranchPopViewRoleItem = RoleSkillBranchPopViewRoleItem;
class TeamTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.SelectHandler = void 0, this.Yai = t => {
            1 === t && this.SelectHandler?.(this.GridIndex)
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
    SetIsSelected(t) {
        this.GetExtendToggle(0).SetToggleState(t ? 1 : 0)
    }
    Refresh(t) {
        var e = this.GetText(1),
            t = teamTabTextKey[t];
        t && LguiUtil_1.LguiUtil.SetLocalTextNew(e, t)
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
        var t = [];
        return t.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(2), t => {
            this.GetItem(3).SetUIActive(t), this.aAC(t)
        })), t.push(new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(4), t => {
            this.GetItem(5).SetUIActive(t)
        })), t
    }
    GetBranchToggle() {
        return this.GetExtendToggle(0)
    }
    aAC(t) {
        t = UE.Rotator.MakeFromEuler(new UE.Vector(0, 0, t ? 0 : 180));
        this.GetItem(1).SetUIRelativeRotation(t)
    }
}
//# sourceMappingURL=FormationRoleSkillBranchPopView.js.map