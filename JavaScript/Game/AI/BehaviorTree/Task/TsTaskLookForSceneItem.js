"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskLookForSceneItem extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.OutBlackboardKey = "LookForSceneItem";
        this.DetectDistance = 0;
        this.NavigationOn = !0;
        this.BotanyItem = !1;
        this.MineralItem = !0;
        this.DropItem = !0;
        this.RecognizableMeteorite = !1;
        this.State = "";
        this.IsInitTsVariables = !1;
        this.TsOutBlackboardKey = "";
        this.TsDetectDistance = 0;
        this.TsNavigationOn = !1;
        this.TsBotanyItem = !1;
        this.TsMineralItem = !1;
        this.TsDropItem = !1;
        this.TmpHandles = [];
        this.TsState = ""
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsOutBlackboardKey = "";
        this.TsDetectDistance = 0;
        this.TsNavigationOn = !1;
        this.TsBotanyItem = !1;
        this.TsMineralItem = !1;
        this.TsDropItem = !1;
        this.TmpHandles = [];
        this.TsState = ""
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsOutBlackboardKey = this.OutBlackboardKey; this.TsDetectDistance = this.DetectDistance; this.TsNavigationOn = this.NavigationOn; this.TsBotanyItem = this.BotanyItem; this.TsMineralItem = this.MineralItem; this.TsDropItem = this.DropItem; this.TsState = this.State; this.TmpHandles = [])
    }
    ReceiveTickAI(e, t, i)
    {
        this.InitTsVariables();
        var r = e.AiController;
        if (r)
            if (this.TsOutBlackboardKey)
            {
                var o = r.CharActorComp.ActorLocationProxy;
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(o; this.TsDetectDistance, 15; this.TmpHandles);
                let i = MathUtils_1.MathUtils.Square(this.DetectDistance);
                s = void 0;
                for (const c of this.TmpHandles)
                    if (c.Entity?.Active)
                    {
                        var h = c.Entity.GetComponent(1).ActorLocationProxy;
                        a = Vector_1.Vector.DistSquared(o, h);
                        if (!(a > i))
                        {
                            var l = c.Entity.GetComponent(0);
                            n = l.GetBaseInfo()?.Category?.CollectType;
                            _ = l.GetBaseInfo()?.Category?.MainType;
                            let t = !1;
                            if ((t = !(t = !(t = !(t = this.TsBotanyItem && "Botany" === n && c.Entity.GetComponent(221)?.IsOnlyCollectOption() ? !0 : t) && this.TsMineralItem && "Mineral" === n ? !0 : t) && this.TsDropItem && "Drop" === _ ? !0 : t) && this.RecognizableMeteorite && "RecognizableMeteorite" === l.GetBaseInfo()?.Category?.MechanismType ? !0 : t) && (!this.TsNavigationOn || AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e, o.ToUeVector(), h.ToUeVector())))
                            {
                                if ("" !== this.TsState)
                                    if (!c.Entity.GetComponent(220)?.ContainsTagByName(this.TsState)) continue;
                                i = a;
                                s = c
                            }
                        }
                    } r = r.CharActorComp.Entity.Id;
                s ? (ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(r; this.TsOutBlackboardKey, s.Id); this.FinishExecute(!0)) : (ControllerHolder_1.ControllerHolder.BlackboardController.RemoveValueByEntity(r; this.TsOutBlackboardKey); this.FinishExecute(!1))
            }
        else this.FinishExecute(!1);
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
e.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
}
exports.default = TsTaskLookForSceneItem;
//# sourceMappingURL=TsTaskLookForSceneItem.js.map
