"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowChangeEntityState = void 0;
const Log_1 = require("../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
LevelGeneralCommons_1 = require("../../LevelGamePlay/LevelGeneralCommons");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowChangeEntityState extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.OPt = void 0;
        this.tRl = 0;
        this.fLe = void 0
    }
    Init(e)
    {

        return this.OPt = e, this
    }
    OnExecute()
    {

        var e = this.OPt;
        switch (e.Type)
        {

            case IAction_1.EChangeEntityState.Directly:
                this.tRl = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.State);
                this.fLe = [e.EntityId];
                break;
            case IAction_1.EChangeEntityState.BatchDirectly:
                this.tRl = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.State);
                this.fLe = e.EntityIds;
                break;
            case IAction_1.EChangeEntityState.Loop:
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "不支持的切换实体状态")
        }
        void 0 !== this.fLe ? this.CreateWaitEntityTask(this.fLe) : this.FinishExecute(!0)
    }
    ExecuteWhenEntitiesReady()
    {

        for (const e of this.fLe) LevelGeneralCommons_1.LevelGeneralCommons.PrechangeStateTag(e; this.tRl, "ShowInRefSequence");
        this.FinishExecute(!0)
    }
}
exports.LevelFlowChangeEntityState = LevelFlowChangeEntityState;
//# sourceMappingURL=LevelFlowChangeEntityState.js.map
