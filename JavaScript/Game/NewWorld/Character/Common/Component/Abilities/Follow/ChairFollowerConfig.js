"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChairFollowerConfig = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../../Core/Define/QueryTypeDefine");
FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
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
DEFAULT_RE_SUMMON_BLOCK_DISTANCE = 200;
DEFAULT_MIN_DISTANCE_TO_OTHER_CHAIR = 200;
DEFAULT_CHAIR_FRONT_YAW_OFFSET = 0;
DEFAULT_CHAIR_MAX_WATER_DEPTH = 20;
DEFAULT_ENABLE_BLOCK_TRACE_CHECK = !1;
DEFAULT_ENABLE_BLOCK_OBJECT_CHECK = !1;
DEFAULT_ENABLE_BLOCK_PROFILE_CHECK = !1;
defaultBlockCheckProfileName = new UE.FName("Pawn");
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
        this.XUS = !1;
        this.NeedExternalPerformanceControl = !0
    }
    get IsLoaded()
    {
        return this.XUS
    }
    ApplyRawConfig(_)
    {
        "Chair" === _.Type && this.YUS(_)
    }
    YUS(_)
    {
        this.lvc = _.Config;
        this.zTS(_)
    }
    zTS(_)
    {
        _ = _.CollisionDetectionRange;
        "Box" === _?.Type && (this.BoxHalfSizeX = this.JTS(_.Size?.X, DEFAULT_CHAIR_BOX_HALF_SIZE_X); this.BoxHalfSizeY = this.JTS(_.Size?.Y, DEFAULT_CHAIR_BOX_HALF_SIZE_Y); this.BoxHalfSizeZ = this.JTS(_.Size?.Z, DEFAULT_CHAIR_BOX_HALF_SIZE_Z); this.BoxCenterOffsetZ = _.Center?.Z ?? DEFAULT_CHAIR_BOX_CENTER_OFFSET_Z)
    }
    Load(e)
    {
        if (this.lvc)
        {
            const t = this.lvc;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PlayerFollowerChairConfig_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_PlayerFollowerChairConfig_C; _ =>
                {
                    this.XUS = !0, _?.IsValid() ? this.rNi(_) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 80, "[ChairFollowerConfig] 加载椅子配置 DA 失败, 使用默认值", ["Path", t]), e()
                })
            })
        }
        else this.XUS = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairFollowerConfig] 未配置 DA 路径, 使用默认配置"), e()
    }
    rNi(_)
    {
        var e = this.JTS(_.AutoHideDistance, DEFAULT_CHAIR_HIDE_DISTANCE);
        t = this.JTS(_.AutoHideDelayMs, DEFAULT_CHAIR_HIDE_DELAY_MS);
        E = (this.HideDistanceSquared = e * e; this.HideDelayMs = t; this.JTS(_.MaxSummonHeightUp, DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_UP));
        A = this.JTS(_.MaxSummonHeightDown, DEFAULT_CHAIR_MAX_SUMMON_HEIGHT_DOWN);
        i = this.JTS(_.GroundProbeDepth, DEFAULT_CHAIR_GROUND_PROBE_DEPTH);
        C = this.JTS(_.GroundFlatTolerance, DEFAULT_CHAIR_GROUND_FLAT_TOLERANCE);
        T = _.SummonHeightOffset ?? DEFAULT_CHAIR_SUMMON_HEIGHT_OFFSET;
        s = this.ZTS(_.ReSummonBlockDistance, DEFAULT_RE_SUMMON_BLOCK_DISTANCE);
        h = this.JTS(_.MinDistanceToOtherChair, DEFAULT_MIN_DISTANCE_TO_OTHER_CHAIR);
        o = this.eRS(_.FrontDirection);
        D = this._FM(_.MaxWaterDepth);
        L = _.BlockCheckProfileName.Name;
        r = this.m7M(_.BlockCheckObjectTypes);
        this.MaxSummonHeightUp = E;
        this.MaxSummonHeightDown = A;
        this.GroundProbeDepth = i;
        this.GroundFlatTolerance = C;
        this.SummonHeightOffset = T;
        this.ReSummonBlockDistanceSquared = 0 < s ? s * s : 0;
        this.MinDistanceToOtherChairSquared = h * h;
        this.ChairFrontYawOffset = o;
        this.MaxWaterDepth = D;
        this.EnableBlockTraceCheck = _.EnableBlockTraceCheck;
        this.BlockCheckTraceType = _.BlockCheckTraceType;
        this.EnableBlockObjectCheck = _.EnableBlockObjectCheck;
        this.BlockCheckObjectTypes = r;
        this.EnableBlockProfileCheck = _.EnableBlockProfileCheck;
        this.BlockCheckProfileName = FNameUtil_1.FNameUtil.IsNothing(L) ? defaultBlockCheckProfileName : L;
        this.EnableBlockObjectCheck && 0 === this.BlockCheckObjectTypes.length && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairFollowerConfig] 已开启ObjectType检测,但BlockCheckObjectTypes为空"), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 80, "[ChairFollowerConfig] 椅子配置加载完成", ["AutoHideDistance", e], ["AutoHideDelayMs", t], ["MaxSummonHeightUp", E], ["MaxSummonHeightDown", A], ["GroundProbeDepth", i], ["GroundFlatTolerance", C], ["SummonHeightOffset", T], ["ReSummonBlockDistance", s], ["MinDistanceToOtherChair", h], ["ChairFrontYawOffset", o], ["MaxWaterDepth", D], ["EnableBlockTraceCheck";
this.EnableBlockTraceCheck], ["BlockCheckTraceType";
this.BlockCheckTraceType], ["EnableBlockObjectCheck";
this.EnableBlockObjectCheck], ["BlockCheckObjectTypes";
this.BlockCheckObjectTypes.join(",")], ["EnableBlockProfileCheck";
this.EnableBlockProfileCheck], ["BlockCheckProfileName";
this.BlockCheckProfileName])
    }
    m7M(e)
    {
        var t = [];
        E = new Set;
        for (let _ = 0; _ < e.Num();
            ++_)
        {
            var A = e.Get(_);
            E.has(A) ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 80, "[ChairFollowerConfig] BlockCheckObjectTypes存在重复配置", ["ObjectType", A]) : (E.add(A), t.push(A))
        }
        return t
    }
    eRS(_)
    {
        _ = Vector_1.Vector.Create(_.X, _.Y, 0);
        return _.IsNearlyZero() ? DEFAULT_CHAIR_FRONT_YAW_OFFSET : _.HeadingAngle() * MathCommon_1.MathCommon.RadToDeg
    }
    JTS(_, e)
    {
        return void 0 !== _ && 0 < _ ? _ : e
    }
    ZTS(_, e)
    {
        return void 0 !== _ && Number.isFinite(_) && 0 <= _ ? _ : e
    }
    _FM(_)
    {
        return void 0 !== _ && Number.isFinite(_) && 0 < _ && _ < MathUtils_1.MathUtils.MaxFloat ? _ : 0
    }
}
exports.ChairFollowerConfig = ChairFollowerConfig;
//# sourceMappingURL=ChairFollowerConfig.js.map
