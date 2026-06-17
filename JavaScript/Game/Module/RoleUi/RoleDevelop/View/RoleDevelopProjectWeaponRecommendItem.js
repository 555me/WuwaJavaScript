"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectWeaponRecommendItem = exports.weaponRecommendLogSubPageList = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopProjectWeaponRecommendListItem_1 = require("./RoleDevelopProjectWeaponRecommendListItem");
exports.weaponRecommendLogSubPageList = [7, 8, 9];
class RoleDevelopProjectWeaponRecommendItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.GVp = void 0, this.A1d = void 0, this.D1d = void 0, this
            .s4e = void 0, this.qVp = void 0, this.oad = () => {
                this.qVp?.()
            }, this.y8i = () => {
                var e;
                this.Pe && ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Pe.GetId()) && 0 < (e =
                        RoleDevelopUtil_1.RoleDevelopUtil.GetHotWeaponGachaIds(this.Pe.GetId(), !0))
                    .length && UiManager_1.UiManager.OpenView("GachaMainView", e[0])
            }, this.OVp = () => {
                var e, t;
                this.Pe && (t = this.Pe.GetDevelopRoleData()
                    .GetWeaponInstance()) && (e = t.GetIncId() ?? 0, t = t.GetItemId(), 0 < e ?
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(e, t) :
                    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(t))
            }, this.FVp = () => {
                var e;
                this.Pe && (e = this.Pe.GetDevelopRoleData()
                    .GetWeaponInstance()) && (e = e.GetIncId(), RoleDevelopUtil_1.RoleDevelopUtil
                    .OpenWeaponReplaceView(this.Pe.GetId(), e), ControllerHolder_1.ControllerHolder
                    .RoleController.LogRoleDevelopClick(this.Pe.GetId(), 2, 6))
            }, this.Bqe = () => {
                return new RoleDevelopProjectWeaponRecommendListItem_1.RoleDevelopProjectWeaponRecommendListItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.oad],
            [12, this.y8i]
        ]
    }
    async OnBeforeStartAsync() {
        this.NVp(), this.dAn(), await this.Oa1()
    }
    NVp() {
        this.GVp = new SmallItemGrid_1.SmallItemGrid, this.GVp.Initialize(this.GetItem(3)
            .GetOwner()), this.GVp.BindOnExtendToggleClicked(this.OVp)
    }
    dAn() {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this.Bqe)
    }
    async Oa1() {
        this.A1d = new ButtonItem_1.ButtonItem, await this.A1d.CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner()), this.A1d.SetLocalTextNew("RoleProject_Button04"), this.A1d.SetFunction(this.FVp),
            this.D1d = new ButtonItem_1.ButtonItem, await this.D1d.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.D1d.SetLocalTextNew("RoleProject_Button04"), this.D1d.SetFunction(this.FVp)
    }
    RefreshByData(e) {
        this.Pe = e, this.qfo(), this.jVp(), this.v4e()
    }
    qfo() {
        if (this.Pe) {
            let e = !1;
            var t, i = this.Pe.GetId();
            ModelManager_1.ModelManager.RoleModel.IsRoleOwned(i) ? (t = this.Pe.GetDevelopRoleData()
                    .GetWeaponInstance(), e = (t && ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(
                        t)) ?? !1) : RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(i) || (e = !0), this
                .GetItem(11)
                .SetUIActive(e)
        }
    }
    jVp() {
        var e, t;
        this.Pe && (t = this.Pe.GetDevelopRoleData(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), t
            .GetWeaponName()), ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.Pe.GetId()) ? (e =
            (t = t.GetWeaponInstance())
            .GetItemId(), ModelManager_1.ModelManager.WeaponModel.IsWeaponHighQuality(t) ? LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(5), "RoleProject_Tips01") : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(5), "RoleProject_Tips08"), t = {
                Type: 4,
                ItemConfigId: e,
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [t.GetLevel()],
                Data: this.Pe
            }, this.GVp.Apply(t), this.GetItem(6)
            .SetUIActive(!0), t = RoleDevelopUtil_1.RoleDevelopUtil.GetHotWeaponGachaIds(e, !0), this
            .GetButton(12)
            .RootUIComp.SetUIActive(0 < t.length)) : (e = this.Pe.GetProjectData()
            .GetWeaponType(), t = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevWeaponItemConfig(e), this.GVp.SetIconByPath(t.WeaponTypeIcon), this.GVp
            .SetBottomTextVisible(!1), this.GVp.SetQuality(), this.GetText(5)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetButton(12)
            .RootUIComp.SetUIActive(!1)), this.A1d.SetUiActive(!0), this.D1d.SetUiActive(!1))
    }
    v4e() {
        if (this.Pe) {
            var t = this.Pe.GetId(),
                i = ConfigManager_1.ConfigManager.RoleDevConfig?.GetWeaponRecommendListConfig(t);
            if (i) {
                var o = [];
                for (let e = 0; e < i.length; e++) {
                    var s = i[e],
                        r = exports.weaponRecommendLogSubPageList[e],
                        s = {
                            DevelopRoleId: t,
                            RecommendWeaponId: s
                        };
                    r && (s.LogRoleId = t, s.LogMainPage = 2, s.LogSubPage = r), o.push(s)
                }
                this.s4e.RefreshByData(o)
            } else this.s4e.RefreshByData([])
        } else this.s4e.RefreshByData([])
    }
    SetClickSwitchCallback(e) {
        this.qVp = e
    }
}
exports.RoleDevelopProjectWeaponRecommendItem = RoleDevelopProjectWeaponRecommendItem;
//# sourceMappingURL=RoleDevelopProjectWeaponRecommendItem.js.map
