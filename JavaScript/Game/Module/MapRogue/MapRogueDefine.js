"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRogueGameInfo = exports.popupModelBaseGenerator = exports.MapGridData = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
GridPathFinder_1 = require("./Utils/GridPathFinder/GridPathFinder");
MapRogueActorPool_1 = require("./Utils/MapRogueActorPool");
GridPopupView_1 = require("./View/Popup/GridPopupView");
GridPopupViewModelBattle_1 = require("./View/Popup/GridPopupViewModelBattle");
GridPopupViewModelBlank_1 = require("./View/Popup/GridPopupViewModelBlank");
GridPopupViewModelBoss_1 = require("./View/Popup/GridPopupViewModelBoss");
GridPopupViewModelEvent_1 = require("./View/Popup/GridPopupViewModelEvent");
TYPE_EVENT_WEIGHT = 1e6;
THOUSANDTH_RATIO = 1e3;

function gridLocationToIndex(t, i, e)
{

    return i * e + t
}

function indexToGridLocation(t, i)
{

    return {

        X: t % i,
        Y: Math.floor(t / i)
    }
}

function parseNumbers(t; i = "#")
{

    t = t.split(i).map(t =>
    {

        t = Number(t);
        return isNaN(t) ? void 0 : t
    });
    return t.some(t => void 0 === t) ? [] : t
}

function inAxisAlignedDiamond([t, i], e)
{

    return Math.abs(t - e.CenterX) / e.RadiusX + Math.abs(i - e.CenterY) / e.RadiusY <= 1
}
class MapGridData
{

    constructor()
    {

        this.GridId = 0;
        this.GridIndex = 0;
        this.GridTypeId = 0;
        this.GroundPathIndex = 0;
        this.ExtraPathIndex = -1;
        this.GridEventId = 0;
        this.GridEventType = 0;
        this.EventType = -1;
        this.Cost = 1;
        this.WalkCost = 0;
        this.EventCost = 0;
        this.IsExplore = !1;
        this.HasVision = !1;
        this.IsBlock = !1;
        this.Walkable = !0;
        this.Lv = 0;
        this.ToleranceLv = 0;
        this.SkipBattleLv = 0;
        this.CanSkipBattle = !1;
        this.OccupiedEffectIdList = [];
        this.RewardItemIdList = [];
        this.ConditionInfo = void 0
    }
    RefreshByServer(t)
    {

        this.GridId = t.v9n;
        this.WalkCost = t.N2s;
        this.EventCost = t.Bl1;
        this.IsExplore = t.sIc;
        this.HasVision = t.aIc;
        this.IsBlock = t.nkc;
        this.Walkable = t.aIc && !t.nkc;
        this.GridTypeId = t.skc;
        this.GridEventId = t.J2s;
        this.Lv = t.mo1;
        this.OccupiedEffectIdList = t.fo1;
        this.RewardItemIdList = t.JI1;
        this.ConditionInfo = t.ZI1;
        this.ToleranceLv = t.zxu;
        this.SkipBattleLv = t.oZu;
        this.CanSkipBattle = t.rZu;
        t = ConfigManager_1.ConfigManager.MapRogueConfig.GetGridEventConfigById(this.GridEventId);
        this.EventType = t?.EventType ?? -1;
        this.GridEventType = t?.ShowType ?? 0;
        this.Cost = this.HasEvent() ? TYPE_EVENT_WEIGHT : 1
    }
    HasEvent(t = this.HasVision)
    {

        return !!t && !this.IsExplore && 0 !== this.GridEventId
    }
    IsValid()
    {

        return 0 !== this.GridId
    }
    NeedTriggerEvent()
    {

        return !this.IsExplore && 0 !== this.GridEventId
    }
    IsUnlock()
    {

        return !this.ConditionInfo || 0 === this.ConditionInfo.s5n || this.ConditionInfo.lMs >= this.ConditionInfo.j6n
    }
}
exports.MapGridData = MapGridData;
const popupType2ModelBaseType = {

[0]: GridPopupViewModelBlank_1.GridPopupViewModelBlank,
    1: GridPopupViewModelEvent_1.GridPopupViewModelEvent,
    2: GridPopupViewModelBattle_1.GridPopupViewModelBattle,
    3: GridPopupViewModelBoss_1.GridPopupViewModelBoss
};

function popupModelBaseGenerator(t, i)
{

    t = new popupType2ModelBaseType[t.GridEventType](t, i);
    return new GridPopupView_1.GridPopupView(t)
}
exports.popupModelBaseGenerator = popupModelBaseGenerator;
class MapRogueGameInfo
{

    constructor()
    {

        this.InstanceId = 0;
        this.RandomSeed = 0;
        this.Yzt = void 0;
        this.WGc = void 0;
        this.QGc = 0;
        this.CurHoverIndex = -1;
        this.CurSelectedIndex = -1;
        this.qc1 = 0;
        this.MapGrids = [];
        this.MapWidth = 0;
        this.MapHeight = 0;
        this.Center = {

            X: 0,
            Y: 0
        };
        this.MoveTimeGap = CommonParamById_1.configCommonParamById.GetFloatConfig("MapRogueRoleMoveSpeed") ?? 100;
        this.wk1 = ConfigManager_1.ConfigManager.MapRogueConfig.GetGlobalParamConfig().FocusTime;
        this.Lo1 = 1;
        this.jP1 = 1;
        this.Gc1 = !1;
        this.sv1 = CommonParamById_1.configCommonParamById.GetIntConfig("MapRogueLvItemId") ?? 0;
        this.ACr = new Set;
        this.IsEnd = !1;
        this.EnterBattleFlag = !1;
        this.eUu = !1;
        this.hZu = !1;
        this.IsSkipBattle = !1;
        this.NotTipsInactiveLink = !1;
        this.MapScale = 1;
        this.ActorPool = void 0;
        this.J71 = void 0;
        this.uL1 = new Set;
        this.Ak1 = new Set;
        this.Path = [];
        this.MoodMin = 0;
        this.MoodMax = 0;
        this.KGc = 0;
        this.g01 = 0;
        this.MoodItemId = CommonParamById_1.configCommonParamById.GetIntConfig("MapRogueMoodItemId") ?? 0;
        this.CurOp = void 0;
        this.ViewOpenPromise = void 0;
        this.ViewShowPromise = void 0;
        this.ViewLoadPromise = void 0;
        this.XGc = 0;
        this.Ro1 = 0;
        this.wo1 = 0;
        this.C01 = [];
        this.TriggerGuideEventOnFocusStart = () =>
        {

            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RogueMapMoveTweenStarOrEnd, !0)
        };
        this.TriggerGuideEventOnFocusEnd = () =>
        {

            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RogueMapMoveTweenStarOrEnd, !1)
        }
    }
    get TeamLv()
    {

        return this.Lo1
    }
    SetTeamLv(t, i)
    {

        var e = t - this.Lo1;
        this.Lo1 = t;
        this.Yzt?.RefreshTeamLv();
        this.Yzt?.MapModule?.RefreshAllEventLv(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RogueResTeamLvChange, t), i && ConfigManager_1.ConfigManager.MapRogueConfig.GetGlobalParamConfig().ShowLvChangeEventType.includes(i) && this.PushGetItemData(this.sv1, e)
    }
    get TeamLvAnim()
    {

        var t = this.jP1;
        return this.jP1 = this.Lo1, t
    }
    get InBattle()
    {

        return this.Gc1
    }
    set InBattle(t)
    {

        this.Gc1 = t
    }
    get PlayerGridIndex()
    {

        return this.qc1
    }
    set PlayerGridIndex(t)
    {

        this.qc1 = t;
        this.Yzt?.MapModule?.SetRolePos(this.PlayerGridIndex);
        this.cL1(this.PlayerGridIndex)
    }
    get CenterIndex()
    {

        return gridLocationToIndex(this.Center.X; this.Center.Y; this.MapWidth)
    }
    GetGridPos(t)
    {

        return indexToGridLocation(t; this.MapWidth)
    }
    GetGridIndex(t, i)
    {

        return gridLocationToIndex(t, i; this.MapWidth)
    }
    Refresh(t)
    {

        this.InstanceId = t.InstanceId;
        this.RandomSeed = t.RandomSeed;
        this.MapGrids = t.MapGrids;
        this.MapWidth = t.MapWidth;
        this.MapHeight = t.MapHeight;
        this.Center.X = Math.floor(this.MapWidth / 2);
        this.Center.Y = Math.floor(this.MapHeight / 2);
        this.qc1 = t.PlayerGridIndex;
        this.Lo1 = t.TeamLv;
        this.jP1 = t.TeamLv;
        this.Gc1 = t.InBattle;
        this.g01 = t.MoodRuleId;
        this.MoodMin = t.MoodMin;
        this.MoodMax = t.MoodMax;
        this.KGc = t.InitMood;
        t = {

            Matrix: this.MapGrids,
            Width: this.MapWidth,
            Height: this.MapHeight
        };
        this.WGc = new GridPathFinder_1.GridPathFinder(t);
        this.ActorPool = new MapRogueActorPool_1.MapRogueActorPool;
        this.IsEnd = !1;
        this.Z71();
        this.e91();
        this.MapScale = this.lZu()
    }
    lZu()
    {

        var t;
        i = ConfigManager_1.ConfigManager.MapRogueConfig.GetInsGridConfigByInstId(this.InstanceId);
        return i ? (i = i.MapInitScale / THOUSANDTH_RATIO, (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RogueResMapScale)) && t.get(this.InstanceId) || i) : 1
    }
    _Zu()
    {

        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RogueResMapScale) ?? new Map;
        t.set(this.InstanceId; this.MapScale), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.RogueResMapScale, t)
    }
    Clear()
    {

        this._Zu();
        this.CurHoverIndex = -1;
        this.CurSelectedIndex = -1;
        this.KGc = 0;
        this.MapGrids.length = 0;
        this.Path.length = 0;
        this.WGc = void 0;
        this.C01.length = 0;
        this.t91();
        this.ActorPool && (this.ActorPool.Clear(); this.ActorPool = void 0)
    }
    BindView(t)
    {

        this.Yzt = t;
        this.Yzt ? this.cL1(this.PlayerGridIndex) : (this.e91(); this.uL1.clear(); this.Ak1.clear())
    }
    get HasBindView()
    {

        return void 0 !== this.Yzt
    }
    get GameStage()
    {

        return this.QGc
    }
    set GameStage(t)
    {

        if (this.GameStage !== t)
        {

            var i = this.GameStage;
            switch (this.QGc = t)
            {

                case 1:
                    this.Yzt?.MapModule?.ResetAllPath();
                    this.Yzt?.MapModule?.SetMapGridBgState(this.CurSelectedIndex, !1);
                    this.CurSelectedIndex = -1;
                    this.CurHoverIndex = -1;
                    this.xk1();
                    this.SetInteractAvailable(1, !0);
                    break;
                case 2:
                    this.SetInteractAvailable(1, !1);
                    break;
                case 3:
                    this.Yzt?.MapModule?.RolePanel.SetRoleAnim("Run");
                    this.Yzt?.MapModule?.RolePanel.SetRolePosItemVisible(!1)
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("RogueBattle", 37, "[MapRogue] GameStageChange", ["CurStage";
this.QGc], ["LastStage", i]);
            this.Yzt?.ChangeGameStagePerformance(i; this.QGc)
        }
    }
    get IsStageAvailable()
    {

        return 1 === this.GameStage
    }
    SetInteractAvailable(t, i)
    {

        i ? this.ACr.delete(t) : this.ACr.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RogueBattle", 37, "[MapRogue] SetInteractAvailable", ["Tag", t], ["TagAvailable", i], ["Available";
0 === this.ACr.size]);
        this.Yzt?.SetInteractAvailable(0 === this.ACr.size)
    }
    get CanInteract()
    {

        return 0 === this.ACr.size
    }
    SetTipsItemProxy(t, i)
    {

        this.Yzt?.SetTipsItem(t, i)
    }
    Z71()
    {

        this.t91();
        this.J71 = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {

            this.ActorPool?.Tick(MapRogueActorPool_1.PROCESSING_INTERVAL)
        }, MapRogueActorPool_1.PROCESSING_INTERVAL)
    }
    t91()
    {

        TimerSystem_1.GameplayTimerSystem.Has(this.J71) && (TimerSystem_1.GameplayTimerSystem.Remove(this.J71); this.J71 = void 0)
    }
    RefreshGrid(t, i)
    {

        t = this.MapGrids[t];
        this.WGc?.UpdateGrid(t);
        this.Yzt?.MapModule?.RefreshMapGrid(t), i && (this.Yzt?.RefreshProgress(), t.IsExplore) && ((i = ConfigManager_1.ConfigManager.MapRogueConfig.GetGlobalParamConfig()).GridTakeTipsEventType.includes(t.EventType) && ControllerHolder_1.ControllerHolder.MapRogueController.OpenRogueTipsView(0, "RogueRes_Event_Rewards_1"), i.GridTakeSpineEventType.includes(t.EventType)) && this.Yzt?.MapModule?.RolePanel.SetRoleAnim("Cheer", !1)
    }
    SetGridData(t, i)
    {

        var e = new MapGridData;
        e.RefreshByServer(i);
        e.GridIndex = t;
        this.Yzt?.MapModule?.RefreshMapGrid(e)
    }
    SetGridVisionProxy(t, i)
    {

        this.Yzt?.MapModule?.SetMapGridBgVision(t, i)
    }
    SetMapGridBgStateProxy(t, i, e)
    {

        this.Yzt?.MapModule?.SetMapGridBgState(t, i, e)
    }
    CanGridCheck(t)
    {

        return this.MapGrids[t].Walkable && t !== this.PlayerGridIndex
    }
    sFc(t)
    {

        return 0 <= t.X && t.X < this.MapWidth && 0 <= t.Y && t.Y < this.MapHeight
    }
    dL1(t)
    {

        var i = new Set;
        t = this.GetGridPos(t);
        for (const e of [
            {

                X: t.X - 1,
                Y: t.Y
},
            {

                X: t.X - 1,
                Y: t.Y + 1
},
            {

                X: t.X,
                Y: t.Y + 1
}]) this.sFc(e) && i.add(this.GetGridIndex(e.X, e.Y));
        return i
    }
    xk1()
    {

        for (const t of this.Ak1) this.Yzt?.MapModule?.SetPerspectiveMode(t, !1);
        this.Ak1.clear()
    }
    Dk1(t)
    {

        var t = this.dL1(t);
        i = new Set([...t].filter(t => this.Ak1.has(t)));
        for (const e of this.Ak1) i.has(e) || this.Yzt?.MapModule?.SetPerspectiveMode(e, !1);
        for (const s of t) i.has(s) || this.Yzt?.MapModule?.SetPerspectiveMode(s, !0);
        this.Ak1 = t
    }
    cL1(t)
    {

        var t = this.dL1(t);
        i = new Set([...t].filter(t => this.uL1.has(t)));
        for (const e of this.uL1) i.has(e) || this.Yzt?.MapModule?.SetPerspectiveMode(e, !1);
        for (const s of t) i.has(s) || this.Yzt?.MapModule?.SetPerspectiveMode(s, !0);
        this.uL1 = t
    }
    IsPosInGridRange(t, i, e)
    {

        e = this.Yzt?.MapModule?.GetGridRangeInfo(e);
        return !!e && inAxisAlignedDiamond([t, i], e)
    }
    FocusOnGrid(t; i = !0, e, s)
    {

        this.Yzt?.MapModule?.FocusOnGrid(t, i, e, s)
    }
    IsOverEventRecommendLv(t)
    {

        var i;
        return !this.MapGrids[t].HasEvent(!0) || (i = this.MapGrids[t].Lv; t = this.MapGrids[t].ToleranceLv; this.TeamLv >= i - t)
    }
    IsGridCanSkipBattle(t)
    {

        var i = this.MapGrids[t];
        return !!i.HasEvent(!0) && !!i.CanSkipBattle && (i = this.MapGrids[t].Lv; t = this.MapGrids[t].SkipBattleLv; this.TeamLv >= i + t)
    }
    get MoveState()
    {

        return this.CurSelectedIndex < 0 ? 1 : this.MapGrids[this.CurSelectedIndex].Walkable ? this.MapGrids[this.CurSelectedIndex].IsUnlock() ? 0 === this.Path.length ? 2 : this.p01(this.Path) ? 3 : 0 : 5 : 4
    }
    p01(i)
    {

        for (let t = 0; t < i.length - 1; t++)
            if (this.MapGrids[i[t]].NeedTriggerEvent()) return !0;
        return !1
    }
    HoverOnTarget(t; i = !0)
    {

        this.HasBindView && (this.CanGridCheck(t) ? (i && (this.CurHoverIndex = t; this.Dk1(this.CurHoverIndex)); this.YGc(t, i)) : (this.CurHoverIndex = -1; this.Yzt?.MapModule?.SetInteractState(!1, !1); this.ResetAllPath(); this.xk1()))
    }
    UnHoverOnTarget(t)
    {

        this.IsStageAvailable && this.CurHoverIndex === t && (this.CurHoverIndex = -1)
    }
    BlankPlaneEnter()
    {

        this.Yzt?.MapModule?.SetInteractState(!1, !1);
        this.CurHoverIndex = -1;
        this.ResetAllPath();
        this.xk1()
    }
    YGc(t, i; e = this.PlayerGridIndex)
    {

        var s;
        !this.MapGrids[t].IsUnlock() || (e = this.GetGridPos(e); s = this.GetGridPos(t); 0 === (e = this.WGc.FindPath(e, s)).length) ? (this.ResetAllPath(); this.Yzt?.MapModule?.SetInteractState(!1, !0, t); this.Yzt?.MapModule?.SetMapGridMoveEnable(t, !1)) : this.p01(e) ? (this.ResetAllPath(); this.Path = e; this.Yzt?.MapModule?.SetInteractState(!1, !0, t); this.Yzt?.MapModule?.SetMapGridMoveEnable(t, !1)) : (this.Yzt?.MapModule?.SetInteractState(!0, !0, t); this.Yzt?.MapModule?.SetMapGridMoveEnable(t, !0), i && (this.CurSelectedIndex = e[e.length - 1]; this.Yzt?.MapModule?.CreateAllMapGridPath(this.Path, e); this.Path = e))
    }
    async CreateGridPathAsync(t)
    {

        this.CurSelectedIndex = t[t.length - 1];
        this.Yzt?.MapModule?.SetMapGridMoveEnable(this.CurSelectedIndex, !0);
        this.Yzt?.MapModule?.SetMapGridBgState(this.CurSelectedIndex, !0);
        this.Yzt?.MapModule?.FocusOnGrid(this.CurSelectedIndex, !0), await this.Yzt?.MapModule?.CreateAllMapGridPathAsync(this.Path, t);
        this.Path = t
    }
    ResetAllPath()
    {

        for (const t of this.Path) this.zGc(t);
        this.Path.length = 0;
        this.Yzt?.MoodBar?.ClosePreviewValue()
    }
    zGc(t)
    {

        this.Yzt?.MapModule?.ResetPath(t)
    }
    SetMood(t, i, e, s; h = !1)
    {

        var r = t - this.KGc;
        this.KGc = t, void 0 !== e && void 0 !== s && (this.MoodMin = e; this.MoodMax = s; this.Yzt?.MoodBar?.SetLimit(this.MoodMin; this.MoodMax));
        this.Yzt?.MoodBar?.SetCurrentValue(t), h || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RogueResMoodChange, t; this.MoodMin; this.MoodMax), i && ConfigManager_1.ConfigManager.MapRogueConfig.GetGlobalParamConfig().ShowMoodChangeEventType.includes(i) && this.PushGetItemData(this.MoodItemId, r)
    }
    get Mood()
    {

        return this.KGc
    }
    set MoodRuleId(t)
    {

        if (this.g01 !== t)
        {

            this.g01 = t;
            var i = ConfigManager_1.ConfigManager.MapRogueConfig.GetMoodRuleById(t);
            if (i) switch (this.Yzt?.MoodBar?.SetMoodRuleId(t); this.Yzt?.RefreshMoodMusicState(), i.Type)
            {

                case 1:
                    ControllerHolder_1.ControllerHolder.MapRogueController.OpenRogueTipsView(0, i.FloatTips);
                    break;
                case 2:
                    ControllerHolder_1.ControllerHolder.MapRogueController.OpenRogueTipsView(1, i.FloatTips)
            }
        }
    }
    get MoodRuleId()
    {

        return this.g01
    }
    e91()
    {

        this.ViewOpenPromise && this.ViewOpenPromise.SetResult();
        this.ViewOpenPromise = new CustomPromise_1.CustomPromise;
        this.ViewLoadPromise && this.ViewLoadPromise.SetResult();
        this.ViewLoadPromise = new CustomPromise_1.CustomPromise;
        this.ViewShowPromise && this.ViewShowPromise.SetResult();
        this.ViewShowPromise = new CustomPromise_1.CustomPromise
    }
    SetMoveTimeGap(t)
    {

        var i = CommonParamById_1.configCommonParamById.GetFloatConfig("MapRogueRoleMoveMaxDuration");
        e = CommonParamById_1.configCommonParamById.GetFloatConfig("MapRogueRoleMoveSpeed");
        this.MoveTimeGap = i < t * e ? Math.floor(i / t) : e
    }
    OnTick(t)
    {

        3 === this.GameStage && (this.XGc += t; this.XGc < this.MoveTimeGap ? (t = this.XGc / this.MoveTimeGap; this.Yzt?.MapModule?.SetRolePosByGrid(t; this.Ro1; this.wo1)) : (this.Yzt?.MapModule?.SetRolePosByGrid(1; this.Ro1; this.wo1); this.CurOp?.Execute(this)))
    }
    OnCheck(t)
    {

        this.IsStageAvailable && (this.CurSelectedIndex = t; 1 === (t = this.MoveState) || 4 === t ? this.CurSelectedIndex = -1 : (this.Yzt?.MapModule?.FocusOnGrid(this.CurSelectedIndex); this.GameStage = 2; t = this.MapGrids[this.CurSelectedIndex]; this.Yzt?.OpenPopupView(t)))
    }
    OnMove(t = this.CurHoverIndex)
    {

        this.IsStageAvailable && (this.CurSelectedIndex = t, 0 !== this.MoveState ? this.CurSelectedIndex = -1 : (this.Yzt?.MapModule?.SetMapGridBgState(this.CurSelectedIndex, !0); this.RequestMove(t =>
        {

            t || this.Yzt?.MapModule?.SetMapGridBgState(this.CurSelectedIndex, !1)
        })))
    }
    RequestMove(t)
    {

        var i = () =>
        {

            t?.(!1)
        };
        const e = () =>
        {

            t?.(!0);
            this.GameStage = 2, ControllerHolder_1.ControllerHolder.MapRogueController.RequestMove(this.Path.slice(1); t =>
            {

                t || (this.GameStage = 1)
            })
        };
        var s;
        h = () =>
        {

            this.IsSkipBattle = !1, e()
        };
        r = () =>
        {

            this.IsSkipBattle = !0, e()
        };
        this.eUu || this.IsOverEventRecommendLv(this.CurSelectedIndex) ? !this.hZu && this.IsGridCanSkipBattle(this.CurSelectedIndex) ? ((s = new ConfirmBoxDefine_1.ConfirmBoxDataNew(349)).HasToggle = !0; s.ToggleTextKey = "RogueRes_FightSweepConfirm_Hint"; s.IsEscViewTriggerCallBack = !1, s.FunctionMap.set(0, i), s.FunctionMap.set(1, h), s.FunctionMap.set(2, r); s.SetToggleFunction(t =>
        {

            this.hZu = t
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(s)) : e() : ((h = new ConfirmBoxDefine_1.ConfirmBoxDataNew(309)).HasToggle = !0; h.ToggleTextKey = "RogueRes_LvlHint_Desc", h.FunctionMap.set(1, i), h.FunctionMap.set(2, e); h.SetToggleFunction(t =>
        {

            this.eUu = t
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(h))
    }
    MoveOneStep(t, i)
    {

        this.zGc(i);
        this.XGc = 0;
        this.Ro1 = t;
        this.wo1 = i;
        this.Yzt?.MapModule?.RolePanel.SetRoleDirection(t < i);
        this.cL1(i)
    }
    EndMove()
    {

        this.CurOp = void 0;
        this.Path.length = 0;
        this.Yzt?.MapModule?.RolePanel.SetRoleAnim("Idle");
        this.Yzt?.MapModule?.RolePanel.SetRolePosItemVisible(!0)
    }
    async TeleportFlow(t, i)
    {

        this.SetInteractAvailable(2, !1);
        for (const s of i) this.SetGridVisionProxy(s, !0);
        this.Yzt?.MapModule?.RolePanel.SetRolePosItemVisible(!1), await this.Yzt.MapModule.PlaySequence("Disappear");
        this.Yzt?.MapModule?.SetRolePos(t);
        this.Yzt?.MapModule?.FocusOnGrid(t);
        const e = new CustomPromise_1.CustomPromise;
        TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {

            e.SetResult()
        }; this.wk1), await e.Promise;
        this.Yzt?.MapModule?.RolePanel.SetRolePosItemVisible(!0);
        this.cL1(t), await this.Yzt.MapModule.PlaySequence("Appear");
        this.SetInteractAvailable(2, !0)
    }
    RoleAnimProxy(t; i = !0)
    {

        this.Yzt?.MapModule?.RolePanel.SetRoleAnim(t, i)
    }
    PushGetItemData(t, i)
    {

        0 !== i && this.C01.push(
        {

            ItemId: t,
            ChangeCount: i
        })
    }
    ShiftGetItemData()
    {

        return this.C01.shift()
    }
    IsGetItemDataEmpty()
    {

        return 0 === this.C01.length
    }
    ExplorationCurrentProgress()
    {

        var t = ConfigManager_1.ConfigManager.MapRogueConfig.GetExploreByInstId(this.InstanceId);
        if (!t) return 0;
        var i;
        e = new Map;
        for (const a of this.MapGrids) a.EventType <= 0 || a.IsExplore && (i = e.get(a.EventType) ?? 0, e.set(a.EventType, i + 1));
        let s = 0;
        h = 0;
        for (const n of t.FinishCountType)
        {

            var [r, o] = parseNumbers(n);
            r = e.get(r) ?? 0;
            s += r, h += o
        }
        return Math.ceil(s / h * 100)
    }
    GetAllExplorationData()
    {

        var s = [];
        h = ConfigManager_1.ConfigManager.MapRogueConfig.GetExploreByInstId(this.InstanceId);
        if (h)
        {

            let t = 0;
            var r;
            o = new Map;
            a = h.ScoreMap;
            for (const v of this.MapGrids) v.EventType <= 0 || (v.IsExplore && (r = o.get(v.EventType) ?? 0, o.set(v.EventType, r + 1)); r = a.get(v.EventType), v.IsExplore && r && (t += r));
            var n = {

                TitleId: "RogueResExplore_1",
                ValueTxt: t.toString()
            };
            s.push(n);
            let i = 0;
            e = 0;
            for (const m of h.FinishCountType)
            {

                var [d, u] = parseNumbers(m);
                d = o.get(d) ?? 0;
                i += d, e += u
            }
            n = Math.ceil(i / e * 100);
            s.push(
            {

                TitleId: "RogueResExplore_2",
                ValueTxt: n + "%"
            });
            for (let t = 0; t < h.CountTypeA.length; t++)
            {

                var [l, p] = parseNumbers(h.CountTypeA[t]);
                l = o.get(l) ?? 0;
                l = {

                    TitleId: h.DescA.at(t) ?? "",
                    ValueTxt: l + "/" + p
                };
                s.push(l)
            }
            for (let t = 0; t < h.CountTypeB.length; t++)
            {

                var _ = h.CountTypeB[t];
                _ = o.get(_) ?? 0;
                _ = {

                    TitleId: h.DescB.at(t) ?? "",
                    ValueTxt: _.toString()
                };
                s.push(_)
            }
        }
        return s
    }
}
exports.MapRogueGameInfo = MapRogueGameInfo;
//# sourceMappingURL=MapRogueDefine.js.map
