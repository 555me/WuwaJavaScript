"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeAbilityRecordPlayerPos = void 0;
const Log_1 = require("../../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../../../../Core/Utils/Math/Vector");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
CodeAbilityBase_1 = require("../CodeAbilityBase");
PAYLOAD_KEY_MAX_RECORD_COUNT = "记录数量";
PAYLOAD_KEY_MAX_RECORD_TIME = "记录时长";
PAYLOAD_KEY_BLACKBOARD_KEY = "黑板Key";
DEFAULT_MAX_RECORD_COUNT = 10;
DEFAULT_MAX_RECORD_TIME = 1e3;
DEFAULT_BLACKBOARD_KEY = "PlayerPos";
MIN_RECORD_INTERVAL = 20;
class CodeAbilityRecordPlayerPos extends CodeAbilityBase_1.CodeAbilityBase
{
    constructor(e, t)
    {
        super(e, t);
        this.j3 = void 0;
        this.qc = 0;
        this.DVM = "";
        this.AVM = 0;
        this.UVM = [];
        this.q7e = e =>
        {
            this.BVM()
        }
    }
    OnInit(e)
    {
        this.qc = e.IntValues.Get(PAYLOAD_KEY_MAX_RECORD_COUNT) ?? DEFAULT_MAX_RECORD_COUNT;
        var t = e.IntValues.Get(PAYLOAD_KEY_MAX_RECORD_TIME) ?? DEFAULT_MAX_RECORD_TIME;
        return this.DVM = e.StringValues.Get(PAYLOAD_KEY_BLACKBOARD_KEY) ?? DEFAULT_BLACKBOARD_KEY;
        this.AVM = Math.floor(t / this.qc);
        this.AVM < MIN_RECORD_INTERVAL && (this.AVM = MIN_RECORD_INTERVAL; this.qc = Math.floor(t / this.AVM)), !0
    }
    OnBegin()
    {
        return this.UVM.length = 0;
        this.BVM();
        this.j3 = TimerSystem_1.TimerSystem.Forever(this.q7e; this.AVM), !0
    }
    OnEnd(e)
    {
        this.j3 && (this.j3.Remove(); this.j3 = void 0)
    }
    OnTick(e)
    {}
    BVM()
    {
        this.UVM.length >= this.qc && this.UVM.shift();
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e = (e?.Valid && (e = e.Entity.GetComponent(1).ActorLocationProxy; this.UVM.push(Vector_1.Vector.Create(e.X, e.Y, e.Z))); this.UVM[0]);
        e && (ControllerHolder_1.ControllerHolder.BlackboardController.SetVectorValueByEntity(this.GetOwnerEntity().Id; this.DVM, e.X, e.Y, e.Z), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 17, "CodeAbilityRecordPlayerPos设置黑板值", ["key";
this.DVM], ["pos", e])
    }
}
exports.CodeAbilityRecordPlayerPos = CodeAbilityRecordPlayerPos;
//# sourceMappingURL=CodeAbilityRecordPlayerPos.js.map
