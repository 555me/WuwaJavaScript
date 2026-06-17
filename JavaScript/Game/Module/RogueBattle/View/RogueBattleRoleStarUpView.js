"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleRoleStarUpView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    RoleController_1 = require("../../RoleUi/RoleController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    RogueBattleFetterUpItem_1 = require("../Component/RogueBattleFetterUpItem"),
    RogueBattleRoleStarItem_1 = require("../Component/RogueBattleRoleStarItem"),
    RogueBattleDefine_1 = require("../RogueBattleDefine");
class RogueBattleRoleStarUpView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.m01 = void 0, this.$be = void 0, this.DT1 = () => {
            var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam)
                .Data.LE1.Al1.zm1,
                e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(e);
            e && RoleController_1.RoleController.OpenRoleMainView(1, 0, [e.TrialRoleId], "RoleSkillTabView")
        }, this.$An = e => {
            "Enter" === e && (this.m01?.PlayTurnAnimation(), this.RefreshStar())
        }, this.ilo = () => {
            ModelManager_1.ModelManager.MapRogueModel.ExecuteOpData(this.OpenParam)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.ilo],
            [5, this.DT1]
        ]
    }
    async OnBeforeStartAsync() {
        this.m01 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), () =>
            new RogueBattleFetterUpItem_1.RogueBattleFetterUpItem, this.GetItem(3)
            .GetOwner()), this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), () =>
            new RogueBattleRoleStarItem_1.RogueBattleRoleStarItem);
        var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam)
            .Data.LE1.Al1,
            t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.if1);
        let r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e.zm1)
            .FormationRoleCard;
        t && -1 !== (e = t.GetRoleSkinId()) && (t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(
            e), r = t.FormationRoleCard), this.SetTextureShowUntilLoaded(r, this.GetTexture(1));
        e = this.BuildFetterData();
        await this.m01.RefreshByDataAsync(e)
    }
    OnAfterShow() {
        this.m01?.GetScrollItemMap()
            .forEach(e => {
                e.PlayExpAnimation()
            })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    BuildFetterData() {
        const i = [];
        const n = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam)
            .Data.LE1.Al1;
        var e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(n.zm1);
        const o = n.Zm1 - n.Jm1;
        return e.BondIds.forEach(t => {
            let e = n.Pl1.find(e => e.v9n === t);
            e = e || ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondDataById(t);
            var r = ModelManager_1.ModelManager.RogueBattleModel.GetRoleBondPreviewDataById(e.v9n, o, e
                    .F6n, e.Whc),
                r = {
                    OldRoleBondInfo: e,
                    NewRoleBondInfo: r,
                    AddStar: o
                };
            i.push(r)
        }), i.sort(RogueBattleDefine_1.sortRogueBattleRoleBondUpdateInfo), i
    }
    RefreshStar() {
        var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam)
            .Data.LE1.Al1,
            t = ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar,
            r = e.Jm1,
            i = e.Zm1,
            n = [];
        for (let e = 0; e < t; e++) e < i ? e >= r ? n.push(2) : n.push(1) : n.push(0);
        this.$be.RefreshByData(n, void 0, !0)
    }
}
exports.RogueBattleRoleStarUpView = RogueBattleRoleStarUpView;
//# sourceMappingURL=RogueBattleRoleStarUpView.js.map
