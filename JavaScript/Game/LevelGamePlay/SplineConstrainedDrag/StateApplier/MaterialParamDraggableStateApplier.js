"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MaterialParamDraggableStateApplier = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
SplineConstrainedCommonDefine_1 = require("../Define/SplineConstrainedCommonDefine");
class MaterialParamDraggableStateApplier
{
    constructor()
    {
        this.Ttv = []
    }
    Initialize(e)
    {
        this.Rtv(e);
        this.Ltv(0, 0, 0)
    }
    ApplyState(e, t)
    {
        switch (0 === this.Ttv.length && this.Rtv(e), t)
        {
            case 1:
                this.Ltv(1, 0, 0);
                break;
            case 2:
                this.Ltv(0, 1, 0);
                break;
            case 3:
                this.Ltv(0, 0, 1);
                break;
            default:
                this.Ltv(0, 0, 0)
        }
    }
    Dispose(e)
    {
        0 === this.Ttv.length && this.Rtv(e);
        this.Ltv(0, 0, 0);
        this.Ttv = []
    }
    Rtv(e)
    {
        if (this.Ttv = [], e?.IsValid())
        {
            var t = e.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
            if (t && 0 !== t.Num())
            {
                for (let e = 0; e < t.Num(); e++)
                {
                    var i = t.Get(e);
                    i?.IsValid() && this.Ttv.push(i)
                }
                0 === this.Ttv.length && Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[MaterialParamDraggableStateApplier] CollectStaticMeshComponents: 可拖拽Actor无StaticMeshComponent来材质表现", ["actor";
e.GetName()])
            }
        }
    }
    Ltv(e, t, i)
    {
        for (const a of this.Ttv) a?.IsValid() && (a.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName(SplineConstrainedCommonDefine_1.DRAGGABLE_STATE_PARAM_NAME_STATE1), e); a.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName(SplineConstrainedCommonDefine_1.DRAGGABLE_STATE_PARAM_NAME_STATE2), t); a.SetScalarParameterValueOnMaterials(FNameUtil_1.FNameUtil.GetDynamicFName(SplineConstrainedCommonDefine_1.DRAGGABLE_STATE_PARAM_NAME_STATE3), i))
    }
}
exports.MaterialParamDraggableStateApplier = MaterialParamDraggableStateApplier;
//# sourceMappingURL=MaterialParamDraggableStateApplier.js.map
