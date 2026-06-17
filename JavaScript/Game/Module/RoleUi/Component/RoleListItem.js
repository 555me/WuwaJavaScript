"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleListItem = exports.RoleListItemData = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    RoleUtils_1 = require("../RoleUtils");
class RoleListItemData {
    constructor() {
        this.RoleDataId = 0, this.NeedShowTrial = !0, this.NeedRedDot = !1, this.TeamPositionType = 0, this.Source =
            0
    }
}
exports.RoleListItemData = RoleListItemData;
const ROLE_MAX_POSITION = 4;
class RoleListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.DataId = 0, this.RoleIconItem = void 0, this.ToggleCallBack = void 0, this
            .CanToggleExecuteChange = void 0, this.cFe = () => {
                this.ToggleCallBack && this.ToggleCallBack(this.GridIndex)
            }, this.CanToggleExecuteChangeInternal = () => !this.CanToggleExecuteChange || this
            .CanToggleExecuteChange(this.GridIndex)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.cFe]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(1);
        this.RoleIconItem = new RoleIconItem, await this.RoleIconItem.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        e && (e.CanExecuteChange.Unbind(), e.CanExecuteChange.Bind(this.CanToggleExecuteChangeInternal))
    }
    s1o(e, t = !0) {
        this.RoleIconItem.Refresh(e);
        var i = this.GetSprite(8);
        this.GetItem(4)
            .SetUIActive(!1), t && e.IsTrialRole() ? (t = RoleUtils_1.RoleUtils.GetTrailRoleLabelIconById(this
                    .DataId), e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), this
                .SetSpriteByPath(e, i, !1), i?.SetUIActive(!0)) : i?.SetUIActive(!1)
    }
    a1o(e) {
        var t = this.DataId;
        switch (e.TeamPositionType) {
            case 1:
                this.jH_(t);
                break;
            case 2:
                this.YGu(t);
                break;
            default:
                this.HH_(t)
        }
    }
    HH_(t) {
        var e, i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0);
        let s = void 0,
            r = 1;
        for (let e = 0; e < i.length; e++) {
            var a = i[e];
            a.GetConfigId === t && (s = a, r = e + 1)
        }
        void 0 !== s ? (e = Math.min(r, ROLE_MAX_POSITION), this.$H_(e)) : this.$H_()
    }
    jH_(e) {
        var e = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(e);
        e <= 0 ? this.$H_() : (e = Math.ceil(e / EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM), this.$H_(e, !
            0))
    }
    YGu(e) {
        e = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(e);
        e <= 0 ? this.$H_() : this.$H_(e, !0)
    }
    c7c() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.DataId);
        this.GetItem(7)
            .SetUIActive(e.GetIsNew())
    }
    BvC(e) {
        1 === e.Source ? (e = void 0 !== ModelManager_1.ModelManager.WheelTowerModel.CheckConflict(e
                .RoleDataId), this.GetItem(9)
                .SetUIActive(e)) : this.GetItem(9)
            .SetUIActive(!1)
    }
    $H_(e = 0, t) {
        var i = 0 < e;
        this.GetItem(2)
            .SetUIActive(i), this.GetItem(5)
            .SetUIActive(i), i && (this.GetText(3)
                .text = "0" + e)
    }
    GetRedDotItem() {
        return this.GetItem(6)
    }
    SetToggleState(e, t = !1) {
        var i = this.GetExtendToggle(0);
        t ? i.SetToggleStateForce(e) : i.SetToggleState(e)
    }
    Refresh(e, t, i) {
        this.DataId = e.RoleDataId;
        var s = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.DataId);
        this.s1o(s, e.NeedShowTrial), this.a1o(e), this.c7c(), this.BvC(e), e.NeedRedDot ? RedDotController_1
            .RedDotController.BindRedDot("RoleSystemRoleList", this.GetRedDotItem(), void 0, this.DataId) : this
            .GetRedDotItem()
            .SetUIActive(!1), t ? this.OnSelected(!1) : this.OnDeselected(!1)
    }
    OnSelected(e) {
        this.SetToggleState(1, !0), this.N1l(this.DataId), this.c7c(), this.RoleIconItem?.PlaySelectSequence()
    }
    N1l(e) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        void 0 !== e && e.TryRemoveNewFlag() && (ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(
            LocalStorageDefine_1.ELocalStoragePlayerKey.RoleDataItem), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.RoleSelectionListUpdate))
    }
    OnDeselected(e) {
        this.SetToggleState(0, !0)
    }
    GetToggleForGuide() {
        return this.GetExtendToggle(0)
    }
}
exports.RoleListItem = RoleListItem;
class RoleIconItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.jPt = 0, this.$pt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    Refresh(e) {
        this.jPt = e.GetRoleConfig()
            .QualityId, this.SetRoleIconByRoleIdOrSkinId(e.GetRoleConfig()
                .RoleHeadIconBig, this.GetTexture(0), e.GetRoleId(), e.GetRoleSkinId(), void 0, "RoleRootView"),
            this.mFe(this.jPt), this.lNp(this.jPt)
    }
    lNp(e) {
        4 === e ? this.$pt.PlaySequencePurely("Purple") : 5 === e && this.$pt.PlaySequencePurely("Yellow")
    }
    PlaySelectSequence() {
        switch (this.jPt) {
            case 4:
                this.$pt.PlaySequencePurely("PurpleSelect");
                break;
            case 5:
                this.$pt.PlaySequencePurely("YellowSelect")
        }
    }
    mFe(e) {
        var t = this.GetSprite(1),
            i = this.GetSprite(2),
            s = this.GetSprite(3),
            r = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_RoleIconBgUnCheckedUnHoverNew" + e),
            r = (this.SetSpriteByPath(r, s, !1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_RoleIconBgUnCheckedHoverNew" + e)),
            s = (this.SetSpriteByPath(r, i, !1), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "SP_RoleIconBgCheckedNew" + e));
        this.SetSpriteByPath(s, t, !1)
    }
}
//# sourceMappingURL=RoleListItem.js.map
