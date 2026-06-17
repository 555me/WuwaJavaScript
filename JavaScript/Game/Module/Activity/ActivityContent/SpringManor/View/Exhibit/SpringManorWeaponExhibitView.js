"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorWeaponExhibitView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    FilterSortEntrance_1 = require("../../../../../Common/FilterSort/FilterSortEntrance"),
    ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine"),
    UiCameraAnimationManager_1 = require("../../../../../UiCameraAnimation/UiCameraAnimationManager"),
    LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    SpringManorDefine_1 = require("../../SpringManorDefine"),
    SpringManorWeaponExhibitGrid_1 = require("./SpringManorWeaponExhibitGrid"),
    SpringManorWeaponSlotToggle_1 = require("./SpringManorWeaponSlotToggle"),
    MIN_DISPLAY_WEAPON_QUALITY = 4;
class SpringManorWeaponExhibitView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Img = [], this.Tmg = void 0, this.bmg = [], this.Rmg = new Map, this.img =
            void 0, this.Lmg = [], this.wmg = -1, this.bdf = void 0, this.Pmg = void 0, this.Amg = [], this
            .Hqd = () => {
                var i = new SpringManorWeaponExhibitGrid_1.SpringManorWeaponExhibitGrid;
                return i.BindOnWeaponSelected(this.Dmg), i
            }, this.FNt = (i, t, e) => {
                i = (i ?? [])
                    .map(i => this.Rmg.get(i));
                this.Umg(i)
            }, this.Dmg = (i, t) => {
                this.bdf = i, this.Tmg.DeselectCurrentGridProxy(), this.Tmg.SelectGridProxy(t, !1), this.kmg()
            }, this.kmg = () => {
                if (!(this.wmg < 0) && this.bdf && !(this.wmg >= this.Img.length)) {
                    const e = this.bdf;
                    var i, t = this.Lmg.findIndex(i => i === e),
                        t = (0 <= t && t !== this.wmg && (i = this.Pmg?.[t], this.Lmg[t] = 0, this.Img[t]
                                ?.SetWeaponItemId(0), void 0 !== i) && this.fmg(i, 0), this.Lmg[this.wmg] = e,
                            this.Img[this.wmg]?.SetWeaponItemId(e), this.qmg(), this.Tmg
                        .RefreshAllGridProxies(), this.Pmg?.[this.wmg]);
                    void 0 !== t && this.fmg(t, this.bdf), this._mg()
                }
            }, this.gmg = () => {
                var i;
                this.wmg < 0 || this.wmg >= this.Img.length || 0 !== this.Lmg[this.wmg] && (this.Lmg[this.wmg] =
                    0, this.Img[this.wmg]?.SetWeaponItemId(0), void 0 !== (i = this.Pmg?.[this.wmg]) && this
                    .fmg(i, 0), this.qmg(), this.Tmg.RefreshAllGridProxies(), this._mg())
            }, this.Jvt = () => {
                var i;
                this.Omg() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(435))
                    .FunctionMap.set(1, () => {
                        this.umg(), this.CloseMe()
                    }), i.FunctionMap.set(2, () => {
                        var i = this.Gmg();
                        ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                            .RequestExhibitionSave(i), this.CloseMe()
                    }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i)) : this.CloseMe()
            }, this.xmg = i => {
                var t = this.wmg;
                t === i ? this.ABg(i) : (this._Tg(i), this.DBg(t, i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UILoopScrollViewComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [13, this.gmg]
        ]
    }
    async OnBeforeStartAsync() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor();
        var i, t = this.OpenParam;
        if (this.Pmg = t.TargetWeaponExhibitEntities, this.Amg = [], this.Pmg)
            for (const e of this.Pmg) void 0 === e ? this.Amg.push(0) : (i = this.Cmg(e)
                ?.GetItemId() ?? 0, this.Amg.push(i));
        await Promise.all([this.pmg(), this.Fmg()]), this.GetButton(12)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(13)
            ?.RootUIComp.SetUIActive(!0), this.Nmg(), this.Smg(), this.Vmg(), this.Hmg()
    }
    OnBeforeShow() {
        this.Vmg()
    }
    OnBeforeDestroy() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this.img?.ClearData(50), this
            .UBg()
    }
    Hmg() {
        if (0 < this.Img.length) {
            let i = this.Lmg.findIndex(i => 0 === i);
            (i < 0 || i >= this.Img.length) && (i = 0), this.xmg(i)
        } else this.wmg = -1;
        this._mg()
    }
    async Fmg() {
        var i = [1, 2, 3, 4, 5].map(async i => {
                var t, i = this.GetItem(i);
                if (i) return await (t = new SpringManorWeaponSlotToggle_1.SpringManorWeaponSlotToggle)
                    .CreateThenShowByActorAsync(i.GetOwner()), t
            }),
            i = await Promise.all(i);
        this.Img = i.filter(i => void 0 !== i), this.Lmg = Array.from(this.Amg), this.Img.forEach((i, t) => {
            i.Setup(t, this.xmg), i.SetWeaponItemId(this.Amg[t])
        })
    }
    Nmg() {
        var i = this.GetLoopScrollViewComponent(6),
            t = this.GetItem(7)
            ?.GetOwner();
        i && t && (this.Tmg = new LoopScrollView_1.LoopScrollView(i, t, this.Hqd))
    }
    Smg() {
        var i = this.GetItem(9);
        i && (this.img = new FilterSortEntrance_1.FilterSortEntrance(i, this.FNt))
    }
    async pmg() {
        var i, t = this.GetItem(0);
        t && (await (i = new PopupCaptionItem_1.PopupCaptionItem)
            .CreateThenShowByActorAsync(t.GetOwner()), i.SetCloseCallBack(this.Jvt), i.SetHelpCallBack(
        () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1
                    .WEAPON_EXHIBIT_HELP_ID)
            }))
    }
    jmg(i) {
        const e = [],
            s = (this.Rmg.clear(), new Set);
        return i.forEach(i => {
            var t = i.GetConfigId();
            s.has(t) || i.GetQuality() < MIN_DISPLAY_WEAPON_QUALITY || (s.add(t), this.Rmg.set(t, {
                ConfigId: t,
                IsSelected: !1
            }), e.push(t))
        }), e
    }
    Vmg() {
        var i = ModelManager_1.ModelManager.InventoryModel.GetWeaponItemDataList(),
            i = this.jmg(i);
        this.img.UpdateData(50, i)
    }
    uTg(i) {
        const e = new Map;
        if (this.Lmg.forEach((i, t) => {
                0 !== i && e.set(i, t)
            }), 0 === e.size) return i;
        var t = [],
            s = [];
        for (const r of i)(e.has(r.ConfigId) ? t : s)
            .push(r);
        return t.sort((i, t) => {
            return e.get(i.ConfigId) - e.get(t.ConfigId)
        }), [...t, ...s]
    }
    Umg(i) {
        this.bmg = this.uTg(i);
        i = 0 < this.bmg.length;
        this.GetItem(8)
            ?.SetUIActive(!i), this.$mg()
    }
    ABg(i) {
        if (0 === this.Img.length) this.wmg = -1;
        else {
            let e = i;
            (e < 0 || e >= this.Img.length) && (e = 0), this.wmg = e, this.Img.forEach((i, t) => {
                i.SetSelected(t === e)
            })
        }
    }
    _mg() {
        var i = 0 <= this.wmg && this.wmg < this.Img.length;
        i && this.GetButton(13)
            ?.SetSelfInteractive(i && this.bdf === this.Lmg[this.wmg])
    }
    Bmg(t) {
        var i = this.bmg.findIndex(i => i.ConfigId === t);
        i < 0 || (this.bdf = this.bmg[i].ConfigId, this.Tmg.ScrollToGridIndex(i, !1), this.Tmg.SelectGridProxy(
            i, !1), this.Dmg(this.bdf, i))
    }
    $mg() {
        this.qmg(), this.Tmg.RefreshByData(this.bmg, void 0, void 0, !0);
        var i = 0 < this.bmg.length;
        void 0 === this.bdf ? this.Tmg.DeselectCurrentGridProxy() : i && (0 !== (i = this.Lmg[this.wmg]) ? this
            .Bmg(i) : this.Bmg(this.bdf))
    }
    qmg() {
        var i = new Set(this.Lmg.filter(i => 0 !== i));
        for (const e of this.bmg) {
            var t = i.has(e.ConfigId);
            e.IsSelected = t
        }
    }
    Cmg(i) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
        if (t) {
            t = t.Entity.GetComponent(357);
            if (t) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58,
                `刷新场景物品展示模型失败，PbDataId: ${i}，Entity没有ActorComponent`)
        }
    }
    fmg(i, t) {
        i = this.Cmg(i);
        return !!i && (0 === t ? i.HideSkeletalMeshComponent() : i.RefreshSkeletalMeshComponent(t), !0)
    }
    umg() {
        if (this.Pmg)
            for (let i = 0; i < this.Pmg.length; i++) {
                var t, e = this.Pmg[i];
                void 0 !== e && (t = this.Amg[i], this.fmg(e, t))
            }
    }
    DBg(i, t) {
        this.Pmg && (void 0 !== i && 0 <= i && i < this.Pmg.length && void 0 !== (i = this.Pmg[i]) && this.Cmg(
                    i)
                ?.SetExhibitShowEffect(!1), 0 <= t) && t < this.Pmg.length && void 0 !== (i = this.Pmg[t]) &&
            this.Cmg(i)
            ?.SetExhibitShowEffect(!0)
    }
    UBg() {
        if (this.Pmg)
            for (const i of this.Pmg) void 0 !== i && this.Cmg(i)
                ?.SetExhibitShowEffect(!1)
    }
    Omg() {
        if (this.Pmg)
            for (let i = 0; i < this.Pmg.length; i++) {
                var t = this.Amg[i];
                if (this.Lmg[i] !== t) return !0
            }
        return !1
    }
    Gmg() {
        var t = [];
        if (this.Pmg)
            for (let i = 0; i < this.Pmg.length; i++) {
                var e, s = this.Pmg[i];
                void 0 !== s && ((s = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)) && (e =
                    this.Lmg[i]) !== this.Amg[i]) && (s = {
                    F4n: MathUtils_1.MathUtils.NumberToLong(s.CreatureDataId),
                    L8n: e
                }, t.push(s))
            }
        return t
    }
    _Tg(i) {
        this.ABg(i);
        i = this.Lmg[i];
        0 !== i ? this.Bmg(i) : (this.Tmg?.DeselectCurrentGridProxy(), this.bdf = void 0), this._mg()
    }
}
exports.SpringManorWeaponExhibitView = SpringManorWeaponExhibitView;
//# sourceMappingURL=SpringManorWeaponExhibitView.js.map
