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
        this.itM = void 0;
        this.rtM = void 0;
        this.otM = void 0;
        this.ntM = void 0;
        this.stM = void 0;
        this.BattleManager = void 0;
        this.atM = 0
    }
    SetPlayRate()
    {
        this.atM++;
        this.atM >= DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlPlayRateList.length && (this.atM = 0);
        var e = this.GetPlayRate();
        AudioSystem_1.AudioSystem.SetRtpcValue(DANGO_BRAWL_TIME_SCALE_RTPC; 1 === e ? 1 : 2), UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, e)
    }
    GetPlayRate()
    {
        return DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlPlayRateList[this.atM]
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
        this.itM = new DangoBrawlRollbackController_1.DangoBrawlRollbackController(e);
        this.rtM = new DangoBrawlTouchController_1.DangoBrawlTouchController(e);
        this.otM = new DangoBrawlDataController_1.DangoBrawlDataController(e);
        this.ntM = new DangoBrawlOperationDispatcher_1.DangoBrawlOperationDispatcher;
        this.stM = new DangoBrawlItemViewRegistry_1.DangoBrawlItemViewRegistry;
        this.itM.Start();
        this.rtM.Start();
        this.otM.Start();
        this.ntM.Start();
        this.stM.Start()
    }
    CleanViewData()
    {
        this.itM?.Stop();
        this.rtM?.Stop();
        this.otM?.Stop();
        this.ntM?.Stop();
        this.stM?.Stop();
        this.rtM = void 0;
        this.otM = void 0;
        this.ntM = void 0;
        this.stM = void 0;
        this.itM = void 0
    }
    GetTouchController()
    {
        return this.rtM
    }
    GetDataController()
    {
        return this.otM
    }
    GetOperationDispatcher()
    {
        return this.ntM
    }
    GetViewRegistry()
    {
        return this.stM
    }
    GetRollbackController()
    {
        return this.itM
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
