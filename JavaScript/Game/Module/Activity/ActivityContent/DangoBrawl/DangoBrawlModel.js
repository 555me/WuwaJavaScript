"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlModel = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
GlobalData_1 = require("../../../../GlobalData");
DangoBrawlBattleManager_1 = require("./DangoBrawlBattleManager");
DangoBrawlDataController_1 = require("./DangoBrawlDataController");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
DangoBrawlRollbackController_1 = require("./Interaction/Commit/DangoBrawlRollbackController");
DangoBrawlOperationDispatcher_1 = require("./Interaction/Operation/DangoBrawlOperationDispatcher");
DangoBrawlItemViewRegistry_1 = require("./Touch/DangoBrawlItemViewRegistry");
DangoBrawlTouchController_1 = require("./Touch/DangoBrawlTouchController");
DANGO_BRAWL_TIME_SCALE_RTPC = "sys_game_3_7_tuanzi_timescale";
class DangoBrawlModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.J6S = void 0;
        this.Z6S = void 0;
        this.e8S = void 0;
        this.t8S = void 0;
        this.i8S = void 0;
        this.BattleManager = void 0;
        this.r8S = 0
    }
    SetPlayRate()
    {
        this.r8S++;
        this.r8S >= DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlPlayRateList.length && (this.r8S = 0);
        var e = this.GetPlayRate();
        AudioSystem_1.AudioSystem.SetRtpcValue(DANGO_BRAWL_TIME_SCALE_RTPC; 1 === e ? 1 : 2), UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, e)
    }
    GetPlayRate()
    {
        return DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlPlayRateList[this.r8S]
    }
    ApplyPlayRate()
    {
        var e = this.GetPlayRate();
        AudioSystem_1.AudioSystem.SetRtpcValue(DANGO_BRAWL_TIME_SCALE_RTPC; 1 === e ? 1 : 2), UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, e)
    }
    ResetPlayRate()
    {
        AudioSystem_1.AudioSystem.SetRtpcValue(DANGO_BRAWL_TIME_SCALE_RTPC, 1), UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, 1)
    }
    CreateViewData(e)
    {
        this.CleanViewData();
        this.J6S = new DangoBrawlRollbackController_1.DangoBrawlRollbackController(e);
        this.Z6S = new DangoBrawlTouchController_1.DangoBrawlTouchController(e);
        this.e8S = new DangoBrawlDataController_1.DangoBrawlDataController(e);
        this.t8S = new DangoBrawlOperationDispatcher_1.DangoBrawlOperationDispatcher;
        this.i8S = new DangoBrawlItemViewRegistry_1.DangoBrawlItemViewRegistry;
        this.J6S.Start();
        this.Z6S.Start();
        this.e8S.Start();
        this.t8S.Start();
        this.i8S.Start()
    }
    CleanViewData()
    {
        this.J6S?.Stop();
        this.Z6S?.Stop();
        this.e8S?.Stop();
        this.t8S?.Stop();
        this.i8S?.Stop();
        this.Z6S = void 0;
        this.e8S = void 0;
        this.t8S = void 0;
        this.i8S = void 0;
        this.J6S = void 0
    }
    GetTouchController()
    {
        return this.Z6S
    }
    GetDataController()
    {
        return this.e8S
    }
    GetOperationDispatcher()
    {
        return this.t8S
    }
    GetViewRegistry()
    {
        return this.i8S
    }
    GetRollbackController()
    {
        return this.J6S
    }
    InitBattleManager()
    {
        this.DestroyBattleManager(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleManagerLifeDebug] InitBattleManager");
        this.BattleManager = new DangoBrawlBattleManager_1.DangoBrawlBattleManager;
        this.BattleManager.Init()
    }
    DestroyBattleManager()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleManagerLifeDebug] DestroyBattleManager");
        this.BattleManager?.Destroy();
        this.BattleManager = void 0
    }
    GetBattleManager(e = !0)
    {
        return void 0 === this.BattleManager && e && Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[GetBattleManager] : BattleManager为空");
        this.BattleManager
    }
}
exports.DangoBrawlModel = DangoBrawlModel;
//# sourceMappingURL=DangoBrawlModel.js.map
