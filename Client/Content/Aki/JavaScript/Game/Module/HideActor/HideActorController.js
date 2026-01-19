"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HideActorController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CampUtils_1 = require("../../NewWorld/Character/Common/Blueprint/Utils/CampUtils");
class HideActorController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.dti = !1, this.Cti = !1, this.jAn.clear(), this.WAn.clear(), this.Tdd = !1, this.Rdd = !1, this.wdd.clear(), this.Ldd.clear(), !0
    }
    static OnTick(t) {
        if (this.Cti)
            for (const i of this.jAn) i.Valid && this.fti(i, !0);
        if (this.Rdd)
            for (const s of this.wdd) s.Valid && this.fti(s, !0)
    }
    static HideMesh() {
        this.dti || (this.dti = !0, this.pti(!0, !1))
    }
    static HideEffect() {
        this.Cti || (this.Cti = !0, this.pti(!1, !0))
    }
    static HideNpcMesh() {
        this.Tdd || (this.Tdd = !0, this.Pdd(!0, !1))
    }
    static HideNpcEffect() {
        this.Rdd || (this.Rdd = !0, this.Pdd(!1, !0))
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
    static pti(t, i) {
        if (Global_1.Global.BaseCharacter)
            for (const r of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) {
                var s, e;
                r.Valid && r.IsInit && r.Entity.Active && (e = (s = r.Entity.GetComponent(3))?.Actor) && e !== Global_1.Global.BaseCharacter && 1 !== CampUtils_1.CampUtils.GetCampRelationship(e.Camp, Global_1.Global.BaseCharacter.Camp) && (t && (e = s.DisableActor("[HideActorController] 隐藏Mesh"), this.WAn.set(r, e)), i) && (this.fti(r, !0), this.jAn.add(r))
            }
    }
    static Pdd(t, i) {
        if (Global_1.Global.BaseCharacter)
            for (const r of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) {
                var s, e;
                r.Valid && r.IsInit && r.Entity.Active && (e = (s = r.Entity.GetComponent(2))?.Actor) && e !== Global_1.Global.BaseCharacter && (e = r.Entity.GetComponent(0))?.Valid && e.IsNpc() && (t && (this.$0d(r, !0), e = s.DisableActor("[HideNpcActorController] 隐藏NpcMesh"), this.Ldd.set(r, e)), i) && (this.fti(r, !0), this.wdd.add(r))
            }
    }
    static vti(t, i) {
        if (t) {
            for (var [s, e] of this.WAn) s.Valid && s.Entity.GetComponent(3).EnableActor(e);
            this.WAn.clear()
        }
        if (i) {
            for (const r of this.jAn) r.Valid && this.fti(r, !1);
            this.jAn.clear()
        }
    }
    static Ddd(t, i) {
        if (t) {
            for (var [s, e] of this.Ldd) s.Valid && (s.Entity.GetComponent(2).EnableActor(e), this.$0d(s, !1));
            this.Ldd.clear()
        }
        if (i) {
            for (const r of this.wdd) r.Valid && this.fti(r, !1);
            this.wdd.clear()
        }
    }
    static fti(t, i) {
        t.Entity.GetComponent(41)?.CurrentSkill?.SetEffectHidden(i), t.Entity.GetComponent(21)?.SetHidden(i)
    }
    static $0d(t, i) {
        t.Entity.GetComponent(85)?.EnableHeadInfo(!i)
    }
    static OnClear() {
        return this.dti = !1, this.Cti = !1, this.vti(!0, !0), this.Tdd = !1, this.Rdd = !1, this.Ddd(!0, !0), !0
    }
}(exports.HideActorController = HideActorController).dti = !1, HideActorController.Cti = !1, HideActorController.jAn = new Set, HideActorController.WAn = new Map, HideActorController.Tdd = !1, HideActorController.Rdd = !1, HideActorController.wdd = new Set, HideActorController.Ldd = new Map;
//# sourceMappingURL=HideActorController.js.map