"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleRoleBuffSelectView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RoleController_1 = require("../../RoleUi/RoleController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RogueBattleRoleBuffItem_1 = require("../Component/RogueBattleRoleBuffItem"),
    RogueBattleRoleStarItem_1 = require("../Component/RogueBattleRoleStarItem"),
    RogueBattleTopPanel_1 = require("../Component/RogueBattleTopPanel");
class RogueBattleRoleBuffSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OVc = void 0, this.$be = void 0, this.clo = void 0, this.ilo = () => {
            var e = this.OpenParam;
            ModelManager_1.ModelManager.MapRogueModel.GetOpData(e)
                .Select(this.OVc.GetSelectedGridIndex()), ModelManager_1.ModelManager.MapRogueModel
                .ExecuteOpData(e)
        }, this.nlo = () => {
            var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam)
                .Data.LE1.Al1.zm1,
                e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(e);
            e && RoleController_1.RoleController.OpenRoleMainView(1, 0, [e.TrialRoleId], "RoleSkillTabView")
        }, this.Xho = e => {
            e === this.OVc.GetSelectedGridIndex() ? (this.OVc?.DeselectCurrentGridProxy(), this.GetButton(4)
                .SetSelfInteractive(!1)) : (this.OVc?.SelectGridProxy(e), this.GetButton(4)
                .SetSelfInteractive(!0))
        }, this.UOe = e => {
            var t = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam),
                i = t.GetGainDataList(),
                r = [];
            for (let e = 0; e < i.length; e++) {
                var a = i[e];
                a.cIc && r.push(a.cIc.v9n)
            }
            e = {
                Index: e,
                AffixIds: r,
                RoleId: t.Data.LE1.QEc.Q6n
            };
            UiManager_1.UiManager.OpenView("RogueBattleRoleAffixDetailView", e)
        }, this.Bqe = () => {
            var e = new RogueBattleRoleBuffItem_1.RogueBattleRoleBuffItem;
            return e.OnSelectCallback = this.Xho, e.OnClickBtnDetailCallback = this.UOe, e
        }, this.$An = e => {
            "Enter" === e && this.aqe()
        }, this.wIc = () => {
            ModelManager_1.ModelManager.RogueBattleModel.ChangeDescMode()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIExtendToggle],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.ilo],
            [5, this.nlo]
        ]
    }
    async OnBeforeStartAsync() {
        this.OVc = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.Bqe), this.clo =
            new RogueBattleTopPanel_1.RogueBattleTopPanel, this.$be = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(7), () => new RogueBattleRoleStarItem_1.RogueBattleRoleStarItem);
        var t = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam);
        if (t) {
            t.UpdateViewFunc = () => {
                var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam);
                this.OVc?.DeselectCurrentGridProxy(), this.OVc?.RefreshByDataAsync(e.GetGainDataList(), !0),
                    this.GetButton(4)
                    .SetSelfInteractive(!1)
            };
            var i = t.Data.LE1.Al1.zm1,
                r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i);
            let e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i)
                .FormationRoleCard;
            r && -1 !== (i = r.GetRoleSkinId()) && (r = ConfigManager_1.ConfigManager.SkinConfig
                    .GetRoleSkinConfig(i), e = r.FormationRoleCard), this.SetTextureByPath(e, this.GetTexture(
                    1)), this.GetButton(4)
                .SetSelfInteractive(!0), await Promise.all([this.OVc.RefreshByDataAsync(t.Data.LE1.QEc.fIc),
                    this.clo.CreateByActorAsync(this.GetItem(0)
                        .GetOwner())
                ]), this.AddChild(this.clo), this.clo.SetCloseBtnActive(!1), this.YJu(), this.OVc
                .SelectGridProxy(0, !0)
        }
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    YJu() {
        var e = this.GetExtendToggle(6),
            t = 1 === ModelManager_1.ModelManager.RogueBattleModel.DescMode ? 0 : 1;
        e?.SetToggleState(t), e?.OnStateChange.Add(this.wIc)
    }
    aqe() {
        var e = ModelManager_1.ModelManager.MapRogueModel.GetOpData(this.OpenParam)
            .Data.LE1.Al1,
            t = ModelManager_1.ModelManager.RogueBattleModel.MaxRoleStar,
            i = e.Jm1,
            r = e.Zm1,
            a = [];
        for (let e = 0; e < t; e++) e < r ? e >= i ? a.push(2) : a.push(1) : a.push(0);
        this.$be.RefreshByData(a, void 0, !0)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (0 !== e.length) return (this.OVc?.GetLayoutItemByIndex(0))
            ?.GetGuideUiItemAndUiItemForShowEx(e)
    }
}
exports.RogueBattleRoleBuffSelectView = RogueBattleRoleBuffSelectView;
//# sourceMappingURL=RogueBattleRoleBuffSelectView.js.map
