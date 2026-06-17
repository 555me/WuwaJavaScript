"use strict";
var SceneItemProceduralMaterialComponent_1, __decorate = this && this.__decorate || function (e, t, o, i) {
    var r, n = arguments.length,
        a = n < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (a = (n < 3 ? r(a) : 3 < n ? r(t, o, a) : r(t, o)) ||
            a);
    return 3 < n && a && Object.defineProperty(t, o, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemProceduralMaterialComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem");
class CustomPrimitiveDataConfig {
    constructor(e) {
        this.Type = "Chair", this.IndexList = [], this.ReferenceActors = [], this.Type = e
    }
}
let SceneItemProceduralMaterialComponent = SceneItemProceduralMaterialComponent_1 =
    class SceneItemProceduralMaterialComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.EIe = void 0, this.Hte = void 0, this.Lo = void 0, this.wyC = new Map, this
                .Rnn = () => {
                    var e = this.Hte.GetInteractionMainActor();
                    if (e) {
                        var t = e.GetAllActor();
                        if (t && 0 !== t.Num())
                            for (const o of this.Lo.ProceduralMaterialConfigs) "CustomPrimitiveData" === o.Type &&
                                this.PyC(o, t)
                    }
                }
        }
        OnInitData(e) {
            this.EIe = this.Entity.GetComponent(0);
            e = e.GetParam(SceneItemProceduralMaterialComponent_1)[0];
            return e ? (this.Lo = e, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 93,
                "[ProceduralMaterialComp] 组件配置缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1)
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(218), this.Hte.GetIsSceneInteractionLoadCompleted() ? this
                .Rnn() : EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneInteractionShowCompleted, this.Rnn), !0
        }
        PyC(e, t) {
            for (const r of e.PrimitiveConfigs) {
                let e = void 0;
                if (e = "Chair" === r.KeyPrefix ? r.KeyPrefix : e) {
                    this.wyC.has(e) || this.wyC.set(e, new CustomPrimitiveDataConfig(e));
                    var o = this.wyC.get(e);
                    o.IndexList.includes(r.Index) || o.IndexList.push(r.Index);
                    for (let e = 0; e < t.Num(); e++) {
                        var i = t.GetKey(e);
                        i.startsWith(r.KeyPrefix) && (i = t.Get(i)) && !o.ReferenceActors.includes(i) && o
                            .ReferenceActors.push(i)
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 93,
                    "[ProceduralMaterialComp] 不存在的交互物类型，请检查配置", ["PbDataId", this.EIe?.GetPbDataId()], [
                        "KeyPrefix", r.KeyPrefix
                    ])
            }
        }
        SetCustomPrimitiveData(e, t) {
            var o = this.wyC.get(e);
            if (o) {
                for (const n of o.ReferenceActors)
                    if (n && n.IsValid()) {
                        var i = n.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
                        if (0 !== i.Num())
                            for (let e = 0; e < i.Num(); e++) {
                                var r = i.Get(e);
                                if (r)
                                    for (const a of o.IndexList) r.SetDefaultCustomPrimitiveDataFloat(a, t)
                            }
                    }
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 93,
                "[ProceduralMaterialComp] 没有记录该类型交互物的数据，请检查配置", ["type", e])
        }
    };
SceneItemProceduralMaterialComponent = SceneItemProceduralMaterialComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(363)], SceneItemProceduralMaterialComponent), exports.SceneItemProceduralMaterialComponent =
    SceneItemProceduralMaterialComponent;
//# sourceMappingURL=SceneItemProceduralMaterialComponent.js.map
