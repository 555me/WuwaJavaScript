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
    CHARACTER = 448,
    NPC = 112;
class HideActorController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.dti = !1, this.Cti = !1, this.jAn.clear(), this.WAn.clear(), this.Tdd = !1, this.Rdd = !1,
                this.wdd.clear(), this.Ldd.clear(), this.S3g = !1, this.M3g = !1, this.PauseTick(), !0
        }
        static OnTick(t) {
            var r;
            (this.dti || this.Cti || this.Tdd || this.Rdd) && (this.S3g || this.M3g ? (this.pti(this.dti, this.Cti,
                    !0), this.Pdd(this.dti, this.Cti, !0)) : 0 < HideActorController.E3g && Global_1.Global
                .BaseCharacter?.IsValid() && HideActorController.I3g !== FNameUtil_1.FNameUtil.NONE && Global_1
                .Global.BaseCharacter.Mesh?.DoesSocketExist(HideActorController.I3g) && ((r = HideActorController
                        .Lz)
                    .FromUeVector(Global_1.Global.BaseCharacter.Mesh.D_GetSocketLocation(HideActorController.I3g)),
                    HideActorController.T3g.Equals(r, MathUtils_1.MathUtils.KindaSmallNumber) || (this.pti(this.dti,
                        this.Cti, !0), this.Pdd(this.dti, this.Cti, !0)))), Macro_1.NOT_SHIPPING_ENVIRONMENT && this
                .jFr && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, HideActorController
                    .T3g.ToUeVector(), HideActorController.E3g, 12, ColorUtils_1.ColorUtils.LinearGreen, 0, 1)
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
            this.E3g === t && this.I3g.op_Equality(r) || (this.E3g = t, this.I3g = r, this.S3g = !0, this.M3g = !0,
                this.ResumeTick())
        }
        static ResetHideParameter() {
            this.E3g = 0, this.I3g = FNameUtil_1.FNameUtil.NONE, this.S3g = !1, this.M3g = !1, this.PauseTick()
        }
        static pti(t, r, o = !1) {
            if (Global_1.Global.BaseCharacter) {
                var e, i, l = HideActorController.b3g(o);
                if (0 < this.WAn.size)
                    for (var [s, h] of this.WAn) l.has(s) || (this.WAn.delete(s), s.Valid && s.Entity.GetComponent(
                            3)
                        .EnableActor(h));
                if (0 < this.jAn.size)
                    for (const a of this.jAn) l.has(a) || (this.jAn.delete(a), a.Valid && this.fti(a, !1));
                for (const c of l) c.Valid && c.IsInit && c.Entity.Active && (i = (e = c.Entity.GetComponent(3))
                        ?.Actor) && i !== Global_1.Global.BaseCharacter && 1 !== CampUtils_1.CampUtils
                    .GetCampRelationship(i.Camp, Global_1.Global.BaseCharacter.Camp) && (!this.WAn.has(c) && t && (
                        i = e.DisableActor("[HideActorController] 隐藏Mesh"), this.WAn.set(c, i)), !this.jAn.has(
                        c)) && r && (this.fti(c, !0), this.jAn.add(c))
            }
        }
        static Pdd(t, r, o = !1) {
            if (Global_1.Global.BaseCharacter) {
                var e, i, l = HideActorController.R3g(o);
                if (0 < this.Ldd.size)
                    for (var [s, h] of this.Ldd) l.has(s) || (this.Ldd.delete(s), s.Valid && (s.Entity.GetComponent(
                            2)
                        .EnableActor(h), this.$0d(s, !1)));
                if (0 < this.wdd.size)
                    for (const a of this.wdd) l.has(a) || (this.wdd.delete(a), a.Valid && this.fti(a, !1));
                for (const c of l) c.Valid && c.IsInit && c.Entity.Active && (i = (e = c.Entity.GetComponent(2))
                        ?.Actor) && i !== Global_1.Global.BaseCharacter && (i = c.Entity.GetComponent(0))
                    ?.Valid && i.IsNpc() && (!this.Ldd.has(c) && t && (this.$0d(c, !0), i = e.DisableActor(
                        "[HideNpcActorController] 隐藏NpcMesh"), this.Ldd.set(c, i)), !this.wdd.has(c)) && r && (this
                        .fti(c, !0), this.wdd.add(c))
            }
        }
        static vti(t, r) {
            if (t) {
                for (var [o, e] of this.WAn) o.Valid && o.Entity.GetComponent(3)
                    .EnableActor(e);
                this.WAn.clear()
            }
            if (r) {
                for (const i of this.jAn) i.Valid && this.fti(i, !1);
                this.jAn.clear()
            }
        }
        static Ddd(t, r) {
            if (t) {
                for (var [o, e] of this.Ldd) o.Valid && (o.Entity.GetComponent(2)
                    .EnableActor(e), this.$0d(o, !1));
                this.Ldd.clear()
            }
            if (r) {
                for (const i of this.wdd) i.Valid && this.fti(i, !1);
                this.wdd.clear()
            }
        }
        static b3g(t) {
            var r;
            return (HideActorController.L3g !== Time_1.Time.Frame || this.S3g || t) && (HideActorController.L3g =
                Time_1.Time.Frame, this.S3g = !1, HideActorController.w3g.clear(), t = Global_1.Global
                .BaseCharacter, 0 < HideActorController.E3g && t?.IsValid() && HideActorController.I3g !==
                FNameUtil_1.FNameUtil.NONE && t.Mesh?.DoesSocketExist(HideActorController.I3g) ? ((r =
                        HideActorController.T3g)
                    .FromUeVector(t.Mesh.D_GetSocketLocation(HideActorController.I3g)), ModelManager_1
                    .ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(r, HideActorController.E3g,
                        CHARACTER, HideActorController.w3g)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "Character", 57, "[HideActorController][Actor]隐藏全部角色", ["baseCharacter", t?.IsValid()],
                        ["HideDistance", HideActorController.E3g], ["HideBasisBoneName", HideActorController
                            .I3g], ["SocketExist", t?.Mesh?.DoesSocketExist(HideActorController.I3g)]),
                    ModelManager_1.ModelManager.CreatureModel.GetAllEntities()
                    .forEach(t => {
                        HideActorController.w3g.add(t)
                    }))), HideActorController.w3g
        }
        static R3g(t) {
            var r;
            return (HideActorController.P3g !== Time_1.Time.Frame || this.M3g || t) && (HideActorController.P3g =
                Time_1.Time.Frame, this.M3g = !1, HideActorController.A3g.clear(), t = Global_1.Global
                .BaseCharacter, 0 < HideActorController.E3g && t?.IsValid() && HideActorController.I3g !==
                FNameUtil_1.FNameUtil.NONE && t.Mesh?.DoesSocketExist(HideActorController.I3g) ? ((r =
                        HideActorController.T3g)
                    .FromUeVector(t.Mesh.D_GetSocketLocation(HideActorController.I3g)), ModelManager_1
                    .ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(r, HideActorController.E3g, NPC,
                        HideActorController.A3g)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 57,
                        "[HideActorController][Npc]隐藏全部角色", ["baseCharacter", t?.IsValid()], ["HideDistance",
                            HideActorController.E3g
                        ], ["HideBasisBoneName", HideActorController.I3g], ["SocketExist", t?.Mesh
                            ?.DoesSocketExist(HideActorController.I3g)
                        ]), ModelManager_1.ModelManager.CreatureModel.GetAllEntities()
                    .forEach(t => {
                        HideActorController.A3g.add(t)
                    }))), HideActorController.A3g
        }
        static fti(t, r) {
            t.Entity.GetComponent(45)
                ?.CurrentSkill?.SetEffectHidden(r), t.Entity.GetComponent(23)
                ?.SetHidden(r)
        }
        static $0d(t, r) {
            t.Entity.GetComponent(89)
                ?.EnableHeadInfo(!r)
        }
        static OnClear() {
            return this.dti = !1, this.Cti = !1, this.vti(!0, !0), this.Tdd = !1, this.Rdd = !1, this.Ddd(!0, !0),
                this.ResetHideParameter(), !0
        }
    }(exports.HideActorController = HideActorController)
    .dti = !1, HideActorController.Cti = !1, HideActorController.jAn = new Set, HideActorController.WAn = new Map,
    HideActorController.Tdd = !1, HideActorController.Rdd = !1, HideActorController.wdd = new Set, HideActorController
    .Ldd = new Map, HideActorController.E3g = 0, HideActorController.I3g = FNameUtil_1.FNameUtil.NONE,
    HideActorController.L3g = 0, HideActorController.P3g = 0, HideActorController.S3g = !1, HideActorController.M3g = !
    1, HideActorController.w3g = new Set, HideActorController.A3g = new Set, HideActorController.T3g = Vector_1.Vector
    .Create(), HideActorController.Lz = Vector_1.Vector.Create(), HideActorController.jFr = !1;
//# sourceMappingURL=HideActorController.js.map
