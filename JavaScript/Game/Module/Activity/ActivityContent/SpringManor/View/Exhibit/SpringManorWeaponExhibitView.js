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
        super(...arguments), this.Omg = [], this.Gmg = void 0, this.Fmg = [], this.Nmg = new Map, this.gmg = void 0, this.Vmg = [], this.Hmg = -1, this.udf = void 0, this.jmg = void 0, this.$mg = [], this.Hqd = () => {
            var i = new SpringManorWeaponExhibitGrid_1.SpringManorWeaponExhibitGrid;
            return i.BindOnWeaponSelected(this.Wmg), i
        }, this.FNt = (i, t, e) => {
            i = (i ?? []).map(i => this.Nmg.get(i));
            this.Qmg(i)
        }, this.Wmg = (i, t) => {
            this.udf = i, this.Gmg.DeselectCurrentGridProxy(), this.Gmg.SelectGridProxy(t, !1), this.Ymg()
        }, this.Ymg = () => {
            if (!(this.Hmg < 0) && this.udf && !(this.Hmg >= this.Omg.length)) {
                const e = this.udf;
                var i, t = this.Vmg.findIndex(i => i === e),
                    t = (0 <= t && t !== this.Hmg && (i = this.jmg?.[t], this.Vmg[t] = 0, this.Omg[t]?.SetWeaponItemId(0), void 0 !== i) && this.wmg(i, 0), this.Vmg[this.Hmg] = e, this.Omg[this.Hmg]?.SetWeaponItemId(e), this.zmg(), this.Gmg.RefreshAllGridProxies(), this.jmg?.[this.Hmg]);
                void 0 !== t && this.wmg(t, this.udf), this.Img()
            }
        }, this.Pmg = () => {
            var i;
            this.Hmg < 0 || this.Hmg >= this.Omg.length || 0 !== this.Vmg[this.Hmg] && (this.Vmg[this.Hmg] = 0, this.Omg[this.Hmg]?.SetWeaponItemId(0), void 0 !== (i = this.jmg?.[this.Hmg]) && this.wmg(i, 0), this.zmg(), this.Gmg.RefreshAllGridProxies(), this.Img())
        }, this.Jvt = () => {
            var i;
            this.Jmg() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(435)).FunctionMap.set(1, () => {
                this.Tmg(), this.CloseMe()
            }), i.FunctionMap.set(2, () => {
                var i = this.Zmg();
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController.RequestExhibitionSave(i), this.CloseMe()
            }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : this.CloseMe()
        }, this.Kmg = i => {
            var t = this.Hmg;
            t === i ? this.SBg(i) : (this.lTg(i), this.MBg(t, i))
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
            [13, this.Pmg]
        ]
    }
    async OnBeforeStartAsync() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor();
        var i, t = this.OpenParam;
        if (this.jmg = t.TargetWeaponExhibitEntities, this.$mg = [], this.jmg)
            for (const e of this.jmg) void 0 === e ? this.$mg.push(0) : (i = this.Amg(e)?.GetItemId() ?? 0, this.$mg.push(i));
        await Promise.all([this.Dmg(), this.efg()]), this.GetButton(12)?.RootUIComp.SetUIActive(!1), this.GetButton(13)?.RootUIComp.SetUIActive(!0), this.tfg(), this.Bmg(), this.ifg(), this.rfg()
    }
    OnBeforeShow() {
        this.ifg()
    }
    OnBeforeDestroy() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this.gmg?.ClearData(50), this.EBg()
    }
    rfg() {
        if (0 < this.Omg.length) {
            let i = this.Vmg.findIndex(i => 0 === i);
            (i < 0 || i >= this.Omg.length) && (i = 0), this.Kmg(i)
        } else this.Hmg = -1;
        this.Img()
    }
    async efg() {
        var i = [1, 2, 3, 4, 5].map(async i => {
                var t, i = this.GetItem(i);
                if (i) return await (t = new SpringManorWeaponSlotToggle_1.SpringManorWeaponSlotToggle).CreateThenShowByActorAsync(i.GetOwner()), t
            }),
            i = await Promise.all(i);
        this.Omg = i.filter(i => void 0 !== i), this.Vmg = Array.from(this.$mg), this.Omg.forEach((i, t) => {
            i.Setup(t, this.Kmg), i.SetWeaponItemId(this.$mg[t])
        })
    }
    tfg() {
        var i = this.GetLoopScrollViewComponent(6),
            t = this.GetItem(7)?.GetOwner();
        i && t && (this.Gmg = new LoopScrollView_1.LoopScrollView(i, t, this.Hqd))
    }
    Bmg() {
        var i = this.GetItem(9);
        i && (this.gmg = new FilterSortEntrance_1.FilterSortEntrance(i, this.FNt))
    }
    async Dmg() {
        var i, t = this.GetItem(0);
        t && (await (i = new PopupCaptionItem_1.PopupCaptionItem).CreateThenShowByActorAsync(t.GetOwner()), i.SetCloseCallBack(this.Jvt), i.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1.WEAPON_EXHIBIT_HELP_ID)
        }))
    }
    ofg(i) {
        const e = [],
            s = (this.Nmg.clear(), new Set);
        return i.forEach(i => {
            var t = i.GetConfigId();
            s.has(t) || i.GetQuality() < MIN_DISPLAY_WEAPON_QUALITY || (s.add(t), this.Nmg.set(t, {
                ConfigId: t,
                IsSelected: !1
            }), e.push(t))
        }), e
    }
    ifg() {
        var i = ModelManager_1.ModelManager.InventoryModel.GetWeaponItemDataList(),
            i = this.ofg(i);
        this.gmg.UpdateData(50, i)
    }
    _Tg(i) {
        const e = new Map;
        if (this.Vmg.forEach((i, t) => {
                0 !== i && e.set(i, t)
            }), 0 === e.size) return i;
        var t = [],
            s = [];
        for (const r of i)(e.has(r.ConfigId) ? t : s).push(r);
        return t.sort((i, t) => {
            return e.get(i.ConfigId) - e.get(t.ConfigId)
        }), [...t, ...s]
    }
    Qmg(i) {
        this.Fmg = this._Tg(i);
        i = 0 < this.Fmg.length;
        this.GetItem(8)?.SetUIActive(!i), this.nfg()
    }
    SBg(i) {
        if (0 === this.Omg.length) this.Hmg = -1;
        else {
            let e = i;
            (e < 0 || e >= this.Omg.length) && (e = 0), this.Hmg = e, this.Omg.forEach((i, t) => {
                i.SetSelected(t === e)
            })
        }
    }
    Img() {
        var i = 0 <= this.Hmg && this.Hmg < this.Omg.length;
        i && this.GetButton(13)?.SetSelfInteractive(i && this.udf === this.Vmg[this.Hmg])
    }
    Xmg(t) {
        var i = this.Fmg.findIndex(i => i.ConfigId === t);
        i < 0 || (this.udf = this.Fmg[i].ConfigId, this.Gmg.ScrollToGridIndex(i, !1), this.Gmg.SelectGridProxy(i, !1), this.Wmg(this.udf, i))
    }
    nfg() {
        this.zmg(), this.Gmg.RefreshByData(this.Fmg, void 0, void 0, !0);
        var i = 0 < this.Fmg.length;
        void 0 === this.udf ? this.Gmg.DeselectCurrentGridProxy() : i && (0 !== (i = this.Vmg[this.Hmg]) ? this.Xmg(i) : this.Xmg(this.udf))
    }
    zmg() {
        var i = new Set(this.Vmg.filter(i => 0 !== i));
        for (const e of this.Fmg) {
            var t = i.has(e.ConfigId);
            e.IsSelected = t
        }
    }
    Amg(i) {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
        if (t) {
            t = t.Entity.GetComponent(344);
            if (t) return t;
            Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58, `刷新场景物品展示模型失败，PbDataId: ${i}，Entity没有ActorComponent`)
        }
    }
    wmg(i, t) {
        i = this.Amg(i);
        return !!i && (0 === t ? i.HideSkeletalMeshComponent() : i.RefreshSkeletalMeshComponent(t), !0)
    }
    Tmg() {
        if (this.jmg)
            for (let i = 0; i < this.jmg.length; i++) {
                var t, e = this.jmg[i];
                void 0 !== e && (t = this.$mg[i], this.wmg(e, t))
            }
    }
    MBg(i, t) {
        this.jmg && (void 0 !== i && 0 <= i && i < this.jmg.length && void 0 !== (i = this.jmg[i]) && this.Amg(i)?.SetExhibitShowEffect(!1), 0 <= t) && t < this.jmg.length && void 0 !== (i = this.jmg[t]) && this.Amg(i)?.SetExhibitShowEffect(!0)
    }
    EBg() {
        if (this.jmg)
            for (const i of this.jmg) void 0 !== i && this.Amg(i)?.SetExhibitShowEffect(!1)
    }
    Jmg() {
        if (this.jmg)
            for (let i = 0; i < this.jmg.length; i++) {
                var t = this.$mg[i];
                if (this.Vmg[i] !== t) return !0
            }
        return !1
    }
    Zmg() {
        var t = [];
        if (this.jmg)
            for (let i = 0; i < this.jmg.length; i++) {
                var e, s = this.jmg[i];
                void 0 !== s && ((s = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s)) && (e = this.Vmg[i]) !== this.$mg[i]) && (s = {
                    F4n: MathUtils_1.MathUtils.NumberToLong(s.CreatureDataId),
                    L8n: e
                }, t.push(s))
            }
        return t
    }
    lTg(i) {
        this.SBg(i);
        i = this.Vmg[i];
        0 !== i ? this.Xmg(i) : (this.Gmg?.DeselectCurrentGridProxy(), this.udf = void 0), this.Img()
    }
}
exports.SpringManorWeaponExhibitView = SpringManorWeaponExhibitView;
//# sourceMappingURL=SpringManorWeaponExhibitView.js.map