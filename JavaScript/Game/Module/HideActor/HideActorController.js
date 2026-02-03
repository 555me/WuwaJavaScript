"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HideActorController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CampUtils_1 = require("../../NewWorld/Character/Common/Blueprint/Utils/CampUtils"),
    ColorUtils_1 = require("../../Utils/ColorUtils"),
    CHARACTER = 224,
    NPC = 56;
class HideActorController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.dti = !1, this.Cti = !1, this.jAn.clear(), this.WAn.clear(), this.Tdd = !1, this.Rdd = !1, this.wdd.clear(), this.Ldd.clear(), this.SNg = !1, this.MNg = !1, this.PauseTick(), !0
    }
    static OnTick(t) {
        var r;
        (this.dti || this.Cti || this.Tdd || this.Rdd) && (this.SNg || this.MNg ? (this.pti(this.dti, this.Cti, !0), this.Pdd(this.dti, this.Cti, !0)) : 0 < HideActorController.ENg && Global_1.Global.BaseCharacter?.IsValid() && HideActorController.INg !== FNameUtil_1.FNameUtil.NONE && Global_1.Global.BaseCharacter.Mesh?.DoesSocketExist(HideActorController.INg) && ((r = HideActorController.Lz).FromUeVector(Global_1.Global.BaseCharacter.Mesh.D_GetSocketLocation(HideActorController.INg)), HideActorController.TNg.Equals(r, MathUtils_1.MathUtils.KindaSmallNumber) || (this.pti(this.dti, this.Cti, !0), this.Pdd(this.dti, this.Cti, !0)))), Macro_1.NOT_SHIPPING_ENVIRONMENT && this.jFr && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, HideActorController.TNg.ToUeVector(), HideActorController.ENg, 12, ColorUtils_1.ColorUtils.LinearGreen, 0, 1)
    }
    static HideMesh() {
        this.dti || (this.dti = !0, this.pti(!0, !1), this.ResumeTick())
    }
    static HideEffect() {
        this.Cti || (this.Cti = !0, this.pti(!1, !0), this.ResumeTick())
    }
    static HideNpcMesh() {
        this.Tdd || (this.Tdd = !0, this.Pdd(!0, !1), this.ResumeTick())
    }
    static HideNpcEffect() {
        this.Rdd || (this.Rdd = !0, this.Pdd(!1, !0), this.ResumeTick())
    }
    static ShowMesh() {
        this.dti && (this.dti = !1, this.vti(!0, !1))
    }
    static ShowEffect() {
        this.Cti && (this.Cti = !1, this.vti(!1, !0))
    }
    static ShowNpcMesh() {
        this.Tdd && (this.Tdd = !1, this.Ddd(!0, !1))
    }
    static ShowNpcEffect() {
        this.Rdd && (this.Rdd = !1, this.Ddd(!1, !0))
    }
    static SetHideParameter(t, r) {
        this.ENg === t && this.INg.op_Equality(r) || (this.ENg = t, this.INg = r, this.SNg = !0, this.MNg = !0, this.ResumeTick())
    }
    static ResetHideParameter() {
        this.ENg = 0, this.INg = FNameUtil_1.FNameUtil.NONE, this.SNg = !1, this.MNg = !1, this.PauseTick()
    }
    static pti(t, r, o = !1) {
        if (Global_1.Global.BaseCharacter) {
            var e, i, l = HideActorController.bNg(o);
            if (0 < this.WAn.size)
                for (var [s, h] of this.WAn) l.has(s) || (this.WAn.delete(s), s.Valid && s.Entity.GetComponent(3).EnableActor(h));
            if (0 < this.jAn.size)
                for (const a of this.jAn) l.has(a) || (this.jAn.delete(a), a.Valid && this.fti(a, !1));
            for (const c of l) c.Valid && c.IsInit && c.Entity.Active && (i = (e = c.Entity.GetComponent(3))?.Actor) && i !== Global_1.Global.BaseCharacter && 1 !== CampUtils_1.CampUtils.GetCampRelationship(i.Camp, Global_1.Global.BaseCharacter.Camp) && (!this.WAn.has(c) && t && (i = e.DisableActor("[HideActorController] 隐藏Mesh"), this.WAn.set(c, i)), !this.jAn.has(c)) && r && (this.fti(c, !0), this.jAn.add(c))
        }
    }
    static Pdd(t, r, o = !1) {
        if (Global_1.Global.BaseCharacter) {
            var e, i, l = HideActorController.RNg(o);
            if (0 < this.Ldd.size)
                for (var [s, h] of this.Ldd) l.has(s) || (this.Ldd.delete(s), s.Valid && (s.Entity.GetComponent(2).EnableActor(h), this.$0d(s, !1)));
            if (0 < this.wdd.size)
                for (const a of this.wdd) l.has(a) || (this.wdd.delete(a), a.Valid && this.fti(a, !1));
            for (const c of l) c.Valid && c.IsInit && c.Entity.Active && (i = (e = c.Entity.GetComponent(2))?.Actor) && i !== Global_1.Global.BaseCharacter && (i = c.Entity.GetComponent(0))?.Valid && i.IsNpc() && (!this.Ldd.has(c) && t && (this.$0d(c, !0), i = e.DisableActor("[HideNpcActorController] 隐藏NpcMesh"), this.Ldd.set(c, i)), !this.wdd.has(c)) && r && (this.fti(c, !0), this.wdd.add(c))
        }
    }
    static vti(t, r) {
        if (t) {
            for (var [o, e] of this.WAn) o.Valid && o.Entity.GetComponent(3).EnableActor(e);
            this.WAn.clear()
        }
        if (r) {
            for (const i of this.jAn) i.Valid && this.fti(i, !1);
            this.jAn.clear()
        }
    }
    static Ddd(t, r) {
        if (t) {
            for (var [o, e] of this.Ldd) o.Valid && (o.Entity.GetComponent(2).EnableActor(e), this.$0d(o, !1));
            this.Ldd.clear()
        }
        if (r) {
            for (const i of this.wdd) i.Valid && this.fti(i, !1);
            this.wdd.clear()
        }
    }
    static bNg(t) {
        var r;
        return (HideActorController.LNg !== Time_1.Time.Frame || this.SNg || t) && (HideActorController.LNg = Time_1.Time.Frame, this.SNg = !1, HideActorController.wNg.clear(), t = Global_1.Global.BaseCharacter, 0 < HideActorController.ENg && t?.IsValid() && HideActorController.INg !== FNameUtil_1.FNameUtil.NONE && t.Mesh?.DoesSocketExist(HideActorController.INg) ? ((r = HideActorController.TNg).FromUeVector(t.Mesh.D_GetSocketLocation(HideActorController.INg)), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(r, HideActorController.ENg, CHARACTER, HideActorController.wNg)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 57, "[HideActorController][Actor]隐藏全部角色", ["baseCharacter", t?.IsValid()], ["HideDistance", HideActorController.ENg], ["HideBasisBoneName", HideActorController.INg], ["SocketExist", t?.Mesh?.DoesSocketExist(HideActorController.INg)]), ModelManager_1.ModelManager.CreatureModel.GetAllEntities().forEach(t => {
            HideActorController.wNg.add(t)
        }))), HideActorController.wNg
    }
    static RNg(t) {
        var r;
        return (HideActorController.PNg !== Time_1.Time.Frame || this.MNg || t) && (HideActorController.PNg = Time_1.Time.Frame, this.MNg = !1, HideActorController.ANg.clear(), t = Global_1.Global.BaseCharacter, 0 < HideActorController.ENg && t?.IsValid() && HideActorController.INg !== FNameUtil_1.FNameUtil.NONE && t.Mesh?.DoesSocketExist(HideActorController.INg) ? ((r = HideActorController.TNg).FromUeVector(t.Mesh.D_GetSocketLocation(HideActorController.INg)), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(r, HideActorController.ENg, NPC, HideActorController.ANg)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 57, "[HideActorController][Npc]隐藏全部角色", ["baseCharacter", t?.IsValid()], ["HideDistance", HideActorController.ENg], ["HideBasisBoneName", HideActorController.INg], ["SocketExist", t?.Mesh?.DoesSocketExist(HideActorController.INg)]), ModelManager_1.ModelManager.CreatureModel.GetAllEntities().forEach(t => {
            HideActorController.ANg.add(t)
        }))), HideActorController.ANg
    }
    static fti(t, r) {
        t.Entity.GetComponent(43)?.CurrentSkill?.SetEffectHidden(r), t.Entity.GetComponent(21)?.SetHidden(r)
    }
    static $0d(t, r) {
        t.Entity.GetComponent(87)?.EnableHeadInfo(!r)
    }
    static OnClear() {
        return this.dti = !1, this.Cti = !1, this.vti(!0, !0), this.Tdd = !1, this.Rdd = !1, this.Ddd(!0, !0), this.ResetHideParameter(), !0
    }
}(exports.HideActorController = HideActorController).dti = !1, HideActorController.Cti = !1, HideActorController.jAn = new Set, HideActorController.WAn = new Map, HideActorController.Tdd = !1, HideActorController.Rdd = !1, HideActorController.wdd = new Set, HideActorController.Ldd = new Map, HideActorController.ENg = 0, HideActorController.INg = FNameUtil_1.FNameUtil.NONE, HideActorController.LNg = 0, HideActorController.PNg = 0, HideActorController.SNg = !1, HideActorController.MNg = !1, HideActorController.wNg = new Set, HideActorController.ANg = new Set, HideActorController.TNg = Vector_1.Vector.Create(), HideActorController.Lz = Vector_1.Vector.Create(), HideActorController.jFr = !1;
//# sourceMappingURL=HideActorController.js.map