"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairFollowerConfig = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../../Core/Define/QueryTypeDefine");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
MathCommon_1 = require("../../../../../../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
DEFAULT_CHAIR_HIDE_DISTANCE = 800;
DEFAULT_CHAIR_HIDE_DELAY_MS = 5e3;
DEFAULT_CHAIR_BOX_HALF_SIZE_X = 40;
DEFAULT_CHAIR_BOX_HALF_SIZE_Y = 40;
DEFAULT_CHAIR_BOX_HALF_SIZE_Z = 45;
DEFAULT_CHAIR_BOX_CENTER_OFFSET_Z = 0;
DEFAULT_CHAIR_SUMMON_HEIGHT_OFFSET = 45;
DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_UP = 30;
DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_DOWN = 10;
DEFAULT_CHAIR_GROUND_PROBE_DEPTH = 30;
DEFAULT_CHAIR_GROUND_FLAT_TOLERANCE = 15;
DEFAULT_RE_SUMMON_BLOCK_DISTANCE = 200;
DEFAULT_MIN_DISTANCE_TO_OTHER_CHAIR = 200;
DEFAULT_CHAIR_FRONT_YAW_OFFSET = 0;
DEFAULT_CHAIR_MAX_WATER_DEPTH = 20;
DEFAULT_ENABLE_BLOCK_TRACE_CHECK = !1;
DEFAULT_ENABLE_BLOCK_OBJECT_CHECK = !1;
DEFAULT_ENABLE_BLOCK_PROFILE_CHECK = !1;
defaultBlockCheckProfileName = new UE.FName("Pawn");
DEFAULT_ENABLE_OVERLAP_CHECK = !1;
defaultOverlapProfileName = new UE.FName("椅子召唤物");
DEFAULT_ENABLE_TICK_GROUND_CHECK = !1;
DEFAULT_TICK_GROUND_CHECK_INTERVAL_MS = 500;
DEFAULT_CHAIR_OVERLAP_DURATION = 0;
DEFAULT_ENABLE_CHECK_GROUND_MOBILITY = !1;
DEFAULT_ENABLE_TICK_CHECK_PLAYER_MOVEMENT = !1;
DEFAULT_CHAIR_TICK_CHECK_PLAYER_MOVEMENT_LENGTH = 50;
DEFAULT_CHAIR_TICK_PLAYER_MOVE_CHECK_INTERVAL_MS = 500;
class ChairFollowerConfig
{
    constructor()
    {
        this.lvc = "";
        this.HideDistanceSquared = DEFAULT_CHAIR_HIDE_DISTANCE * DEFAULT_CHAIR_HIDE_DISTANCE;
        this.HideDelayMs = DEFAULT_CHAIR_HIDE_DELAY_MS;
        this.BoxHalfSizeX = DEFAULT_CHAIR_BOX_HALF_SIZE_X;
        this.BoxHalfSizeY = DEFAULT_CHAIR_BOX_HALF_SIZE_Y;
        this.BoxHalfSizeZ = DEFAULT_CHAIR_BOX_HALF_SIZE_Z;
        this.BoxCenterOffsetZ = DEFAULT_CHAIR_BOX_CENTER_OFFSET_Z;
        this.SummonHeightOffset = DEFAULT_CHAIR_SUMMON_HEIGHT_OFFSET;
        this.MaxSummonHeightUp = DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_UP;
        this.MaxSummonHeightDown = DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_DOWN;
        this.GroundProbeDepth = DEFAULT_CHAIR_GROUND_PROBE_DEPTH;
        this.GroundFlatTolerance = DEFAULT_CHAIR_GROUND_FLAT_TOLERANCE;
        this.ReSummonBlockDistanceSquared = 0 < DEFAULT_RE_SUMMON_BLOCK_DISTANCE ? DEFAULT_RE_SUMMON_BLOCK_DISTANCE * DEFAULT_RE_SUMMON_BLOCK_DISTANCE : 0;
        this.MinDistanceToOtherChairSquared = DEFAULT_MIN_DISTANCE_TO_OTHER_CHAIR * DEFAULT_MIN_DISTANCE_TO_OTHER_CHAIR;
        this.ChairFrontYawOffset = DEFAULT_CHAIR_FRONT_YAW_OFFSET;
        this.MaxWaterDepth = DEFAULT_CHAIR_MAX_WATER_DEPTH;
        this.EnableBlockTraceCheck = DEFAULT_ENABLE_BLOCK_TRACE_CHECK;
        this.BlockCheckTraceType = QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock;
        this.EnableBlockObjectCheck = DEFAULT_ENABLE_BLOCK_OBJECT_CHECK;
        this.BlockCheckObjectTypes = [];
        this.EnableBlockProfileCheck = DEFAULT_ENABLE_BLOCK_PROFILE_CHECK;
        this.BlockCheckProfileName = defaultBlockCheckProfileName;
        this.EnableOverlapCheck = DEFAULT_ENABLE_OVERLAP_CHECK;
        this.OverlapProfileName = defaultOverlapProfileName;
        this.EnableTickGroundCheck = DEFAULT_ENABLE_TICK_GROUND_CHECK;
        this.TickGroundCheckIntervalMs = DEFAULT_TICK_GROUND_CHECK_INTERVAL_MS;
        this.OverlapDuration = DEFAULT_CHAIR_OVERLAP_DURATION;
        this.CheckGroundMobility = DEFAULT_ENABLE_CHECK_GROUND_MOBILITY;
        this.EnableTickCheckPlayerMovement = DEFAULT_ENABLE_TICK_CHECK_PLAYER_MOVEMENT;
        this.PlayerMoveCheckLengthSquared = DEFAULT_CHAIR_TICK_CHECK_PLAYER_MOVEMENT_LENGTH * DEFAULT_CHAIR_TICK_CHECK_PLAYER_MOVEMENT_LENGTH;
        this.TickPlayerMoveCheckIntervalMs = DEFAULT_CHAIR_TICK_PLAYER_MOVE_CHECK_INTERVAL_MS;
        this.NvS = !1;
        this.NeedExternalPerformanceControl = !0
    }
    get IsLoaded()
    {
        return this.NvS
    }
    ApplyRawConfig(_)
    {
        "Chair" === _.Type && this.VvS(_)
    }
    VvS(_)
    {
        this.lvc = _.Config;
        this.ugS(_)
    }
    ugS(_)
    {
        _ = _.CollisionDetectionRange;
        "Box" === _?.Type && (this.BoxHalfSizeX = this.cgS(_.Size?.X, DEFAULT_CHAIR_BOX_HALF_SIZE_X); this.BoxHalfSizeY = this.cgS(_.Size?.Y, DEFAULT_CHAIR_BOX_HALF_SIZE_Y); this.BoxHalfSizeZ = this.cgS(_.Size?.Z, DEFAULT_CHAIR_BOX_HALF_SIZE_Z); this.BoxCenterOffsetZ = _.Center?.Z ?? DEFAULT_CHAIR_BOX_CENTER_OFFSET_Z)
    }
    Load(e)
    {
        if (this.lvc)
        {
            const E = this.lvc;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PlayerFollowerChairConfig_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(E, UE.BP_PlayerFollowerChairConfig_C; _ =>
                {
                    this.NvS = !0, _?.IsValid() ? this.rNi(_) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairFollowerConfig] 加载椅子配置 DA 失败, 使用默认值", ["Path", E]), e()
                })
            })
        }
        else this.NvS = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairFollowerConfig] 未配置 DA 路径, 使用默认配置"), e()
    }
    rNi(_)
    {
        var e = this.cgS(_.AutoHideDistance, DEFAULT_CHAIR_HIDE_DISTANCE);
        E = this.OLM(_.AutoHideDelayMs, DEFAULT_CHAIR_HIDE_DELAY_MS, "AutoHideDelayMs");
        t = (this.HideDistanceSquared = e * e; this.HideDelayMs = E; this.cgS(_.MaxSummonHeightUp, DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_UP));
        i = this.cgS(_.MaxSummonHeightDown, DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_DOWN);
        A = this.cgS(_.GroundProbeDepth, DEFAULT_CHAIR_GROUND_PROBE_DEPTH);
        C = this.cgS(_.GroundFlatTolerance, DEFAULT_CHAIR_GROUND_FLAT_TOLERANCE);
        T = _.SummonHeightOffset ?? DEFAULT_CHAIR_SUMMON_HEIGHT_OFFSET;
        L = this.dgS(_.ReSummonBlockDistance, DEFAULT_RE_SUMMON_BLOCK_DISTANCE);
        s = this.cgS(_.MinDistanceToOtherChair, DEFAULT_MIN_DISTANCE_TO_OTHER_CHAIR);
        h = this.mgS(_.FrontDirection);
        r = this.DyM(_.MaxWaterDepth);
        o = _.BlockCheckProfileName.Name;
        D = this.YTM(_.BlockCheckObjectTypes);
        I = _.OverlapProfileName.Name;
        R = this.OLM(_.OverlapDuration, DEFAULT_CHAIR_OVERLAP_DURATION, "OverlapDuration");
        H = this.cgS(_.TickCheckPlayerMovementLength, DEFAULT_CHAIR_TICK_CHECK_PLAYER_MOVEMENT_LENGTH);
        this.MaxSummonHeightUp = t;
        this.MaxSummonHeightDown = i;
        this.GroundProbeDepth = A;
        this.GroundFlatTolerance = C;
        this.SummonHeightOffset = T;
        this.ReSummonBlockDistanceSquared = 0 < L ? L * L : 0;
        this.MinDistanceToOtherChairSquared = s * s;
        this.ChairFrontYawOffset = h;
        this.MaxWaterDepth = r;
        this.EnableBlockTraceCheck = _.EnableBlockTraceCheck;
        this.BlockCheckTraceType = _.BlockCheckTraceType;
        this.EnableBlockObjectCheck = _.EnableBlockObjectCheck;
        this.BlockCheckObjectTypes = D;
        this.EnableBlockProfileCheck = _.EnableBlockProfileCheck;
        this.BlockCheckProfileName = FNameUtil_1.FNameUtil.IsNothing(o) ? defaultBlockCheckProfileName : o;
        this.EnableOverlapCheck = _.EnableOverlapCheck;
        this.OverlapProfileName = FNameUtil_1.FNameUtil.IsNothing(I) ? defaultOverlapProfileName : I;
        this.EnableTickGroundCheck = _.EnableTickGroundCheck;
        this.TickGroundCheckIntervalMs = this.OLM(_.TickGroundCheckIntervalMs, DEFAULT_TICK_GROUND_CHECK_INTERVAL_MS, "TickGroundCheckIntervalMs");
        this.OverlapDuration = R;
        this.CheckGroundMobility = _.CheckGroundMobility;
        this.EnableTickCheckPlayerMovement = _.EnableTickCheckPlayerMovement;
        this.PlayerMoveCheckLengthSquared = H * H;
        this.TickPlayerMoveCheckIntervalMs = this.OLM(_.TickPlayerMoveCheckIntervalMs, DEFAULT_CHAIR_TICK_PLAYER_MOVE_CHECK_INTERVAL_MS, "TickPlayerMoveCheckIntervalMs");
        this.EnableBlockObjectCheck && 0 === this.BlockCheckObjectTypes.length && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairFollowerConfig] 已开启ObjectType检测,但BlockCheckObjectTypes为空"), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairFollowerConfig] 椅子配置加载完成", ["AutoHideDistance", e], ["AutoHideDelayMs", E], ["MaxSummonHeightUp", t], ["MaxSummonHeightDown", i], ["GroundProbeDepth", A], ["GroundFlatTolerance", C], ["SummonHeightOffset", T], ["ReSummonBlockDistance", L], ["MinDistanceToOtherChair", s], ["ChairFrontYawOffset", h], ["MaxWaterDepth", r], ["EnableBlockTraceCheck";
this.EnableBlockTraceCheck], ["BlockCheckTraceType";
this.BlockCheckTraceType], ["EnableBlockObjectCheck";
this.EnableBlockObjectCheck], ["BlockCheckObjectTypes";
this.BlockCheckObjectTypes.join(",")], ["EnableBlockProfileCheck";
this.EnableBlockProfileCheck], ["BlockCheckProfileName";
this.BlockCheckProfileName], ["EnableOverlapCheck";
this.EnableOverlapCheck], ["OverlapProfileName";
this.OverlapProfileName], ["EnableTickGroundCheck";
this.EnableTickGroundCheck], ["TickGroundCheckIntervalMs";
this.TickGroundCheckIntervalMs], ["OverlapDuration";
this.OverlapDuration], ["CheckGroundMobility";
this.CheckGroundMobility], ["EnableTickCheckPlayerMovement";
this.EnableTickCheckPlayerMovement], ["PlayerMoveCheckLengthSquared";
this.PlayerMoveCheckLengthSquared], ["TickPlayerMoveCheckIntervalMs";
this.TickPlayerMoveCheckIntervalMs])
    }
    YTM(e)
    {
        var E = [];
        t = new Set;
        for (let _ = 0; _ < e.Num();
            ++_)
        {
            var i = e.Get(_);
            t.has(i) ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairFollowerConfig] BlockCheckObjectTypes存在重复配置", ["ObjectType", i]) : (t.add(i), E.push(i))
        }
        return E
    }
    mgS(_)
    {
        _ = Vector_1.Vector.Create(_.X, _.Y, 0);
        return _.IsNearlyZero() ? DEFAULT_CHAIR_FRONT_YAW_OFFSET : _.HeadingAngle() * MathCommon_1.MathCommon.RadToDeg
    }
    cgS(_, e)
    {
        return void 0 !== _ && 0 < _ ? _ : e
    }
    dgS(_, e)
    {
        return void 0 !== _ && Number.isFinite(_) && 0 <= _ ? _ : e
    }
    OLM(_, e, E)
    {
        return void 0 === _ || !Number.isFinite(_) || _ <= 0 ? e : _ < TimerSystem_1.MIN_TIME ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairFollowerConfig] 定时器间隔过小, 已抬到最小间隔", ["Field", E], ["Value", _], ["Clamped", TimerSystem_1.MIN_TIME]), TimerSystem_1.MIN_TIME) : _ > TimerSystem_1.MAX_TIME ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairFollowerConfig] 定时器间隔过大, 已夹到最大间隔", ["Field", E], ["Value", _], ["Clamped", TimerSystem_1.MAX_TIME]), TimerSystem_1.MAX_TIME) : _
    }
    DyM(_)
    {
        return void 0 !== _ && Number.isFinite(_) && 0 < _ && _ < MathUtils_1.MathUtils.MaxFloat ? _ : 0
    }
}
exports.ChairFollowerConfig = ChairFollowerConfig;
//# sourceMappingURL=ChairFollowerConfig.js.map
