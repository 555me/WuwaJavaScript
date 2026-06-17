"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FurnitureEntityVisibleManager = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
class FurnitureEntityVisibleManager
{

    constructor()
    {

        this.sSg = [];
        this.njg = void 0;
        this.XoC = !1
    }
    LockFurnitureEntity()
    {

        this.XoC = !0
    }
    UnlockFurnitureEntity()
    {

        this.XoC = !1
    }
    DisabledAllEntities()
    {

        if (!(0 < this.sSg.length))
        {

            var r = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (r)
            {

                var e = ModelManager_1.ModelManager.FurnitureModel.cVn;
                e = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(e);
                t = e.EntityWhiteList;
                i = e.ShopNpcEntityId;
                for (const a of r)
                {

                    var o;
                    n = a.Entity;
                    n && n.Active && (o = n.GetComponent(0)) && this.cHg(o) && !t.includes(a.PbDataId) && a.PbDataId !== i && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(n, !1, "进入家具装修状态"); this.sSg.push(a))
                }
            }
        }
    }
    EnabledAllEntities()
    {

        if (this.EnableAllFurnitureEntity(), 0 !== this.sSg.length)
        {

            for (const e of this.sSg)
            {

                var r = e.Entity;
                r && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !0, "离开家具装修状态")
            }
            this.sSg.length = 0
        }
    }
    EnableAllFurnitureEntity()
    {

        if (!this.XoC)
        {

            var r = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (r)
                for (const o of r)
                {

                    var e, t;
                    i = o.Entity;
                    !i || i.Active || (t = i.GetComponent(0)) && (e = t.FurnitureSlotId; t = t.FurnitureId, e <= 0 || t <= 0 || ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i, !0, "进入家具装修状态"))
                }
        }
    }
    TryEnableFurnitureEntity(r)
    {

        var e, t;
        return !(this.XoC || !(r = r.Entity) || r.Active || !(t = r.GetComponent(0)) || (e = t.FurnitureSlotId; t = t.FurnitureId, e <= 0) || t <= 0 || (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !0, "FurnitureAddByAoi"), 0))
    }
    EnableSpareShopNpcEntity()
    {

        var r = ModelManager_1.ModelManager.FurnitureModel.cVn;
        r = ConfigManager_1.ConfigManager.FurnitureConfig.GetGameplayConfigById(r).SpareShopNpcEntityId;
        r = (this.njg = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r); this.njg?.Entity);
        r && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !0, "进入家具装修状态")
    }
    DisableSpareShopNpcEntity()
    {

        var r = this.njg?.Entity;
        r && (ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r, !1, "退出家具装修状态"); this.njg = void 0)
    }
    cHg(r)
    {

        return r.IsRole() || r.IsPlayer() || r.IsNpc() || r.IsSceneItem() || r.IsAnimal()
    }
}
exports.FurnitureEntityVisibleManager = FurnitureEntityVisibleManager;
//# sourceMappingURL=FurnitureEntityVisibleManager.js.map
