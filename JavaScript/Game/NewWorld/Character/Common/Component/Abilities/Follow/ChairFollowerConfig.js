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
DEFAULT_CHAIR_SUMMON_BLOCK_RANGE = 0;
DEFAULT_CHAIR_FRONT_YAW_OFFSET = 0;
DEFAULT_CHAIR_MAX_WATER_DEPTH = 20;
DEFAULT_ENABLE_BLOCK_TRACE_CHECK = !0;
DEFAULT_ENABLE_BLOCK_OBJECT_CHECK = !1;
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
        this.SummonBlockRangeSquared = 0 < DEFAULT_CHAIR_SUMMON_BLOCK_RANGE ? DEFAULT_CHAIR_SUMMON_BLOCK_RANGE * DEFAULT_CHAIR_SUMMON_BLOCK_RANGE : 0;
        this.ChairFrontYawOffset = DEFAULT_CHAIR_FRONT_YAW_OFFSET;
        this.MaxWaterDepth = DEFAULT_CHAIR_MAX_WATER_DEPTH;
        this.EnableBlockTraceCheck = DEFAULT_ENABLE_BLOCK_TRACE_CHECK;
        this.BlockCheckTraceType = QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock;
        this.EnableBlockObjectCheck = DEFAULT_ENABLE_BLOCK_OBJECT_CHECK;
        this.BlockCheckObjectType = QueryTypeDefine_1.KuroObjectTypeQuery.Pawn;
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
    Load(A)
    {
        if (this.lvc)
        {
            const e = this.lvc;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PlayerFollowerChairConfig_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.BP_PlayerFollowerChairConfig_C; _ =>
                {
                    this.NvS = !0, _?.IsValid() ? this.rNi(_) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairFollowerConfig] 加载椅子配置 DA 失败, 使用默认值", ["Path", e]), A()
                })
            })
        }
        else this.NvS = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairFollowerConfig] 未配置 DA 路径, 使用默认配置"), A()
    }
    rNi(_)
    {
        var A = this.cgS(_.AutoHideDistance, DEFAULT_CHAIR_HIDE_DISTANCE);
        e = this.cgS(_.AutoHideDelayMs, DEFAULT_CHAIR_HIDE_DELAY_MS);
        E = (this.HideDistanceSquared = A * A; this.HideDelayMs = e; this.cgS(_.MaxSummonHeightUp, DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_UP));
        t = this.cgS(_.MaxSummonHeightDown, DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_DOWN);
        i = this.cgS(_.GroundProbeDepth, DEFAULT_CHAIR_GROUND_PROBE_DEPTH);
        C = this.cgS(_.GroundFlatTolerance, DEFAULT_CHAIR_GROUND_FLAT_TOLERANCE);
        T = _.SummonHeightOffset ?? DEFAULT_CHAIR_SUMMON_HEIGHT_OFFSET;
        s = this.dgS(_.SummonBlockRange, DEFAULT_CHAIR_SUMMON_BLOCK_RANGE);
        h = this.mgS(_.FrontDirection);
        H = this.DyM(_.MaxWaterDepth);
        this.MaxSummonHeightUp = E;
        this.MaxSummonHeightDown = t;
        this.GroundProbeDepth = i;
        this.GroundFlatTolerance = C;
        this.SummonHeightOffset = T;
        this.SummonBlockRangeSquared = 0 < s ? s * s : 0;
        this.ChairFrontYawOffset = h;
        this.MaxWaterDepth = H;
        this.EnableBlockTraceCheck = _.EnableBlockTraceCheck;
        this.BlockCheckTraceType = _.BlockCheckTraceType;
        this.EnableBlockObjectCheck = _.EnableBlockObjectCheck;
        this.BlockCheckObjectType = _.BlockCheckObjectType, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairFollowerConfig] 椅子配置加载完成", ["AutoHideDistance", A], ["AutoHideDelayMs", e], ["MaxSummonHeightUp", E], ["MaxSummonHeightDown", t], ["GroundProbeDepth", i], ["GroundFlatTolerance", C], ["SummonHeightOffset", T], ["SummonBlockRange", s], ["ChairFrontYawOffset", h], ["MaxWaterDepth", H], ["EnableBlockTraceCheck";
this.EnableBlockTraceCheck], ["BlockCheckTraceType";
this.BlockCheckTraceType], ["EnableBlockObjectCheck";
this.EnableBlockObjectCheck], ["BlockCheckObjectType";
this.BlockCheckObjectType])
    }
    mgS(_)
    {
        _ = Vector_1.Vector.Create(_.X, _.Y, 0);
        return _.IsNearlyZero() ? DEFAULT_CHAIR_FRONT_YAW_OFFSET : _.HeadingAngle() * MathCommon_1.MathCommon.RadToDeg
    }
    cgS(_, A)
    {
        return void 0 !== _ && 0 < _ ? _ : A
    }
    dgS(_, A)
    {
        return void 0 !== _ && Number.isFinite(_) && 0 <= _ ? _ : A
    }
    DyM(_)
    {
        return void 0 !== _ && Number.isFinite(_) && 0 < _ && _ < MathUtils_1.MathUtils.MaxFloat ? _ : 0
    }
}
exports.ChairFollowerConfig = ChairFollowerConfig;
//# sourceMappingURL=ChairFollowerConfig.js.map
