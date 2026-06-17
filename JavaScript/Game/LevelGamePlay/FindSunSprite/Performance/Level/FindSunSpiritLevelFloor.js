"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritLevelFloor = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ILevelPlay_1 = require("../../../../../UniverseEditor/Interface/ILevelPlay"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class FindSunSpiritLevelFloor {
    constructor() {
        this.eYf = void 0, this.nfn = void 0, this.eVm = UE.NewArray(UE.BuiltinInt), this.tYf = UE.NewArray(UE
            .BuiltinInt)
    }
    async SpawnFloorAsync(e, i) {
        var t = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble);
        if (t?.IsValid()) {
            this.eYf = t;
            const s = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.NiagaraSystem, e => {
                var t, r = this.eYf;
                e?.IsValid() && r?.IsValid() && (t = r.AddComponentByClass(UE.NiagaraComponent
                    .StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1))
                    ?.IsValid() && ((this.nfn = t)
                        .SetAsset(e), this.yfn(t), r.D_K2_SetActorTransform(i.ToUeTransform(), !1, void 0, !
                            0)), s.SetResult()
            }), await s.Promise
        }
    }
    yfn(e) {
        var t = ModelManager_1.ModelManager.FindSunSpiritModel,
            r = t.LevelConfig,
            t = t.LevelPlay,
            e = (e.SetIntParameter(FNameUtil_1.FNameUtil.GetDynamicFName("XSize"), r.LevelWidth), e.SetIntParameter(
                    FNameUtil_1.FNameUtil.GetDynamicFName("YSize"), r.LevelHeight), this.eVm.Empty(), this.tYf
                .Empty(), r.ModifierList[t.SelectedModifierIndex]),
            i = e.ModifyIndexSet,
            s = t.GridList,
            o = s.length;
        for (let e = 0; e < o; e++) {
            var a = s[e];
            this.eVm.Add(this.iYf(a.Type, a.IsBlock)), this.tYf.Add(a.IsMutable && i.has(e) ? 1 : 0)
        }
        UE.NiagaraDataInterfaceArrayFunctionLibrary.SetNiagaraArrayInt32(this.nfn, FNameUtil_1.FNameUtil
                .GetDynamicFName("GridArray"), this.eVm), UE.NiagaraDataInterfaceArrayFunctionLibrary
            .SetNiagaraArrayInt32(this.nfn, FNameUtil_1.FNameUtil.GetDynamicFName("OutlineArray"), this.tYf)
    }
    RefreshFloor() {
        if (this.nfn?.IsValid()) {
            var t = ModelManager_1.ModelManager.FindSunSpiritModel.LevelPlay.GridList,
                r = t.length;
            for (let e = 0; e < r; e++) {
                var i = t[e];
                this.eVm.Set(e, this.iYf(i.Type, i.IsBlock))
            }
            UE.NiagaraDataInterfaceArrayFunctionLibrary.SetNiagaraArrayInt32(this.nfn, FNameUtil_1.FNameUtil
                .GetDynamicFName("GridArray"), this.eVm)
        }
    }
    RefreshOutline() {
        if (this.nfn?.IsValid()) {
            var e = ModelManager_1.ModelManager.FindSunSpiritModel,
                t = e.LevelConfig,
                e = e.LevelPlay,
                r = t.ModifierList[e.SelectedModifierIndex].ModifyIndexSet,
                i = e.GridList,
                s = i.length;
            for (let e = 0; e < s; e++) {
                var o = i[e];
                this.tYf.Set(e, o.IsMutable && r.has(e) ? 1 : 0)
            }
            UE.NiagaraDataInterfaceArrayFunctionLibrary.SetNiagaraArrayInt32(this.nfn, FNameUtil_1.FNameUtil
                .GetDynamicFName("OutlineArray"), this.tYf)
        }
    }
    ClearFloor() {
        this.nfn = void 0, this.eYf?.IsValid() && ActorSystem_1.ActorSystem.Put(
            "FindSunSpiritLevelFloor.ClearFloor", this.eYf), this.eYf = void 0
    }
    iYf(e, t) {
        switch (e) {
            case ILevelPlay_1.EFindSunSpiritGridType.NormalFloor:
                return 1;
            case ILevelPlay_1.EFindSunSpiritGridType.MutableFloor:
                return t ? 3 : 2;
            default:
                return 0
        }
    }
}
exports.FindSunSpiritLevelFloor = FindSunSpiritLevelFloor;
//# sourceMappingURL=FindSunSpiritLevelFloor.js.map
