"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleFavorContentItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class RoleFavorContentItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ContentData = void 0, this.H5e = void 0, this.e0t = void 0, this.j5e = void 0,
            this.Gke = void 0, this.f_o = 1, this.p_o = void 0, this.CloseAudioDelegate = void 0, this
            .OnMontageCompleted = void 0, this.OnToggleClick = t => {
                this.j5e && (this.e0t.RootUIComp.SetUIActive(t = 1 === t), this.j5e(t, this.ContentData, this))
            }, this.OnButtonClick = () => {
                this.Gke && this.Gke(this.ContentData, this)
            }, this.EndPlay = () => {
                this.M_o(1)
            }, this.StartPlay = () => {
                this.M_o(0)
            }, this.BNe = () => {
                let t = 0;
                var i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.ContentData.RoleId),
                    s = i.GetFavorData();
                t = 3 === this.ContentData.FavorContentType ? (i = ModelManager_1.ModelManager.MotionModel
                        .GetRoleMotionState(i.GetRoleId(), this.ContentData.ConfigId), Number(i)) : s
                    .GetFavorItemState(this.ContentData.ConfigId, this.ContentData.FavorContentType), this
                    .GetItem(5)
                    .SetUIActive(1 === t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIExtendToggle],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [4, this.OnToggleClick],
            [6, this.OnButtonClick]
        ]
    }
    OnStart() {
        this.H5e = this.GetExtendToggle(4), this.e0t = this.GetButton(6), this.e0t.RootUIComp.SetUIActive(!1)
    }
    Refresh(t, i, s) {
        this.ContentData = t, this.GridIndex = s, this.DisplayIndex = s, this.RefreshContentItem()
    }
    RefreshContentItem() {
        switch (this.ContentData.FavorContentType) {
            case 3:
                this.E_o(), this.H5e.bToggleOnSelect = !1;
                break;
            case 1:
            case 2:
                this.S_o();
                break;
            case 0:
                this.y_o(), this.H5e.bToggleOnSelect = !1;
                break;
            case 4:
                this.I_o()
        }
    }
    BindToggleFunction(t) {
        this.j5e = t
    }
    BindButtonFunction(t) {
        this.Gke = t
    }
    T_o() {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), "FavorBaseInfo"), this.SetLockItemActive(!1), this
            .GetItem(5)
            .SetUIActive(!1), this.p_o = 2
    }
    L_o() {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), "FavorPowerFile"), this.SetLockItemActive(!1), this
            .GetItem(5)
            .SetUIActive(!1), this.p_o = 2
    }
    S_o() {
        var t = this.ContentData.FavorExperienceSubType;
        1 === t ? this.T_o() : 2 === t ? this.L_o() : this.D_o()
    }
    D_o() {
        var t = this.ContentData;
        this.R_o(), this.GetText(3)
            .SetText(t.Title), this.BNe()
    }
    E_o() {
        var t = this.ContentData;
        this.R_o(), this.GetText(3)
            .SetText(t.Title), 2 === this.p_o && this.M_o(1), this.U_o(), this.BNe()
    }
    y_o() {
        var t = this.ContentData;
        this.R_o(), this.GetText(3)
            .SetText(t.Title), 0 !== this.p_o && this.M_o(1), this.A_o(), this.BNe()
    }
    I_o() {
        var t = this.ContentData,
            i = (this.R_o(), this.GetText(3));
        i.SetText(t.Title), 2 !== this.p_o && LguiUtil_1.LguiUtil.SetLocalText(i, "Unknown"), this.BNe()
    }
    U_o() {
        this.OnMontageCompleted || (this.OnMontageCompleted = (t, i) => {
            i || this.EndPlay()
        })
    }
    A_o() {
        this.CloseAudioDelegate || (this.CloseAudioDelegate = (0, puerts_1.toManualReleaseDelegate)(() => {
            this.EndPlay()
        }))
    }
    OnBeforeDestroy() {
        this.ContentData = void 0, this.H5e = void 0, this.e0t = void 0, this.j5e = void 0, this.Gke = void 0,
            this.f_o = 1, this.p_o = 0, this.CloseAudioDelegate && ((0, puerts_1.releaseManualReleaseDelegate)(
                this.EndPlay), this.CloseAudioDelegate = void 0), this.OnMontageCompleted && (this
                .OnMontageCompleted = void 0)
    }
    R_o() {
        var t, i = this.ContentData.FavorContentType,
            s = this.ContentData.ConfigId;
        3 === i ? (t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.ContentData.RoleId), t =
            ModelManager_1.ModelManager.MotionModel.GetRoleMotionState(t.GetRoleId(), s), this.p_o = Number(
                t), this.SetLockItemActive(2 !== this.p_o)) : (t = ModelManager_1.ModelManager.RoleModel
            .GetRoleInstanceById(this.ContentData.RoleId)
            .GetFavorData()
            .GetFavorItemState(s, i), this.SetLockItemActive(0 === t), this.p_o = t)
    }
    SetLockItemActive(t) {
        this.GetItem(0)
            .SetUIActive(t), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1)
    }
    M_o(t) {
        var i;
        !this.ContentData || 3 !== (i = this.ContentData.FavorContentType) && 0 !== i || 0 !== this.p_o && (this
            .f_o = t, this.GetItem(0)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(0 === t), this.GetItem(2)
            .SetUIActive(1 === t))
    }
    GetCurVoiceState() {
        return this.f_o
    }
    SetToggleState(t) {
        this.H5e && this.H5e.SetToggleState(t)
    }
    SetButtonActive(t) {
        this.e0t && this.e0t.RootUIComp.SetUIActive(t)
    }
}
exports.RoleFavorContentItem = RoleFavorContentItem;
//# sourceMappingURL=RoleFavorContentItem.js.map
