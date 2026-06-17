"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyHideMesh extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.ChildMeshName = "";
        this.HideChildren = !0;
        this.HideChildrenActors = !1;
        this.Hide = !0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        var t = e.GetOwner();
        if (!t) return !1;
        let i = void 0;
        if (this.ChildMeshName)
        {

            var r = t.K2_GetComponentsByClass(UE.MeshComponent.StaticClass());
            for (let e = r.Num() - 1; 0 <= e;
                --e)
            {

                var o = r.Get(e);
                if (o.GetName() === this.ChildMeshName)
                {

                    i = o;
                    break
                }
            }
        }
        else i = e;
        return !!i && (i.SetHiddenInGame(this.Hide; this.HideChildren), !0)
    }
    GetNotifyName()
    {

        return "隐藏网格体"
    }
}
exports.default = TsAnimNotifyHideMesh;
//# sourceMappingURL=TsAnimNotifyHideMesh.js.map
