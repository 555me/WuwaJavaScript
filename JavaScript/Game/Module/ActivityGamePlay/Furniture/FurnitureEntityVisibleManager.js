"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureEntityVisibleManager = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class FurnitureEntityVisibleManager {
    constructor() {
        this.nSg = [], this.z6g = void 0, this.Njg = !1
    }
    LockFurnitureEntity() {
        this.Njg = !0
    }
    UnlockFurnitureEntity() {
        this.Njg = !1
    }
    DisabledAllEntities() {
        if (!(0 < this.nSg.length)) {
            var r = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (r) {
                var e = ModelManager_1.ModelManager.FurnitureModel.cVn,
                    e = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(e),
                    t = e.EntityWhiteList,
                    i = e.ShopNpcEntityId;
                for (const a of r) {
                    var o, n = a.Entity;
                    n && n.Active && (o = n.GetComponent(0)) && this.L6g(o) && !t.includes(a.PbDataId) && a.PbDataId !== i && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(n, !1, "进入家具装修状态"), this.nSg.push(a))
                }
            }
        }
    }
    EnabledAllEntities() {
        if (this.EnableAllFurnitureEntity(), 0 !== this.nSg.length) {
            for (const e of this.nSg) {
                var r = e.Entity;
                r && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !0, "离开家具装修状态")
            }
            this.nSg.length = 0
        }
    }
    EnableAllFurnitureEntity() {
        if (!this.Njg) {
            var r = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (r)
                for (const o of r) {
                    var e, t, i = o.Entity;
                    !i || i.Active || (t = i.GetComponent(0)) && (e = t.FurnitureSlotId, t = t.FurnitureId, e <= 0 || t <= 0 || ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !0, "进入家具装修状态"))
                }
        }
    }
    TryEnableFurnitureEntity(r) {
        var e, t;
        return !(this.Njg || !(r = r.Entity) || r.Active || !(t = r.GetComponent(0)) || (e = t.FurnitureSlotId, t = t.FurnitureId, e <= 0) || t <= 0 || (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !0, "FurnitureAddByAoi"), 0))
    }
    EnableSpareShopNpcEntity() {
        var r = ModelManager_1.ModelManager.FurnitureModel.cVn,
            r = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(r).SpareShopNpcEntityId,
            r = (this.z6g = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r), this.z6g?.Entity);
        r && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !0, "进入家具装修状态")
    }
    DisableSpareShopNpcEntity() {
        var r = this.z6g?.Entity;
        r && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !1, "退出家具装修状态"), this.z6g = void 0)
    }
    L6g(r) {
        return r.IsRole() || r.IsPlayer() || r.IsNpc() || r.IsSceneItem() || r.IsAnimal()
    }
}
exports.FurnitureEntityVisibleManager = FurnitureEntityVisibleManager;
//# sourceMappingURL=FurnitureEntityVisibleManager.js.map