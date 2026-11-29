"use strict";
var CharacterInputComponent_1;
__decorate = this && this.__decorate || function (t, i, e, s)
{
    var h;
    r = arguments.length;
    n = r < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (n = (r < 3 ? h(n) : 3 < r ? h(i, e, n) : h(i, e)) || n);
    return 3 < r && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterInputComponent = exports.MoveInputSimButtonLogic = exports.InputCache = exports.InputCommand = exports.InputEvent = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
Log_1 = require("../../../../../Core/Common/Log");
Stats_1 = require("../../../../../Core/Common/Stats");
Time_1 = require("../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../Camera/CameraController");
CameraModel_1 = require("../../../../Camera/CameraModel");
CameraUtility_1 = require("../../../../Camera/CameraUtility");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
InputController_1 = require("../../../../Input/InputController");
InputEnums_1 = require("../../../../Input/InputEnums");
InputFilter_1 = require("../../../../Input/InputFilter");
InputFilterManager_1 = require("../../../../Input/InputFilterManager");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
FormationAttributeController_1 = require("../../../../Module/Abilities/FormationAttributeController");
FormationDataController_1 = require("../../../../Module/Abilities/FormationDataController");
GravityUtils_1 = require("../../../../Utils/GravityUtils");
RoleGaitStatic_1 = require("../../Role/Component/Define/RoleGaitStatic");
RoleAudioController_1 = require("../../Role/RoleAudioController");
CharacterUnifiedStateTypes_1 = require("./Abilities/CharacterUnifiedStateTypes");
InputActiveCondition_1 = require("./Input/InputActive/InputActiveCondition");
ExtraInputLayer_1 = require("./Input/InputLayer/ExtraInputLayer");
InputLayerQueryHelper_1 = require("./Input/InputLayerHelper/InputLayerQueryHelper");
QuadrupedControlLogic_1 = require("./Move/Quadruped/QuadrupedControlLogic");
CustomMovementDefine_1 = require("./Move/CustomMovementDefine");
ZERO_TIME = 0;
NULL_CONFIG_TIME = -1;
INVALID_PRIORITY = -1;
INVALID_PRIORITY_INDEX = -1;
INVALID_INPUT_TIME = -1;
MOVE_VECTOR_CACHE_TIME = 100;
EXIT_CLIMB_BLOCK_ATTACK_RELEASE_TIME = .25;
CAMERA_FOLLOW_FORWARD_ANGLE = 50;
FIRST_PERSON_CONFIG_MAP_PATH = "/Game/Aki/Character/Role/Common/Data/DA/DA_FirstPersonConfigMap.DA_FirstPersonConfigMap";
LOW_STRENGTH_EXIT_VALUE = 2200;
STAND_INPUT_DELAY = 150;
FACING_SHOULDER_STAND_INPUT_DELAY = 200;
STAND_INPUT_TURN_THRESHOLD = Math.cos(60 * MathUtils_1.MathUtils.DegToRad);
FACING_INPUT_THRESHOLD_IN_LOCK_MODE = 60;
SPRINT_POSITION_STATES = new Set([CharacterUnifiedStateTypes_1.ECharPositionState.Ground, CharacterUnifiedStateTypes_1.ECharPositionState.Air, CharacterUnifiedStateTypes_1.ECharPositionState.Water, CharacterUnifiedStateTypes_1.ECharPositionState.MechAllTerrain]);
interruptAutoMoving = [0, 1, 2, 3, 4, 5, 7, 8, 9];
class InputEvent
{
    constructor(t, i, e; s = -1; h = 0)
    {
        this.Action = t;
        this.State = i;
        this.Time = e;
        this.Id = s;
        this.MoveInputYaw = h
    }
}
exports.InputEvent = InputEvent;
class InputCommand
{
    constructor(t, i, e, s, h; r = -1)
    {
        this.Action = t;
        this.State = i;
        this.Time = e;
        this.Command = s;
        this.Index = h;
        this.Id = r
    }
}
exports.InputCommand = InputCommand;
class InputCache
{
    constructor(t, i, e, s, h; r = -1; n = 0)
    {
        this.Action = t;
        this.State = i;
        this.Time = e;
        this.WorldTime = s;
        this.AccumulateTime = h;
        this.Id = r;
        this.MoveInputYaw = n
    }
}
exports.InputCache = InputCache;
class InputContinuously
{
    constructor(t, i)
    {
        this.Gtr = !1;
        this.hCc = !1;
        this.Cce = 0;
        this.ZSc = 0;
        this.InAirTime = 0;
        this.InDelayExitTime = 0;
        this.r1t = 0;
        this.AutoGlideTime = 0;
        this.DelayExitTime = 0;
        this.QC1 = void 0;
        this.KC1 = void 0;
        this.Lie = void 0;
        this.$zo = void 0;
        this.Lie = t;
        this.$zo = i
    }
    InitConfig()
    {
        this.r1t = CommonParamById_1.configCommonParamById.GetIntConfig("ConstantSprintEnterTime");
        this.AutoGlideTime = CommonParamById_1.configCommonParamById.GetIntConfig("ConstantSprintAutoGlideTime");
        this.DelayExitTime = CommonParamById_1.configCommonParamById.GetIntConfig("ConstantSprintSpecialStateOffset");
        var t = CommonParamById_1.configCommonParamById.GetIntArrayConfig("ConstantSprintListeningBuffStopList");
        i = CommonParamById_1.configCommonParamById.GetStringArrayConfig("ConstantSprintListeningTagStopList");
        if (t && 0 < t.length && (this.QC1 = []; this.QC1.push(...t)), i && 0 < i.length)
        {
            this.KC1 = [];
            for (const s of i)
            {
                var e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s);
                this.KC1.push(e)
            }
        }
    }
    GetAutoMovingState()
    {
        var t = ModelManager_1.ModelManager.BattleUiModel.FormationData.AutoMovingSettingEnable && this.CheckTagAndBuff();
        return this.Gtr && !t && this.ResetAutoMovingState("不满足默认奔跑条件"), t
    }
    CheckTagAndBuff()
    {
        return !!this.Lie?.HasTag(-69562997) && this.XC1()
    }
    SetAutoMovingState(t; i = !1)
    {
        this.hCc = i;
        this.Gtr = t;
        this.lCc(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "切换自动持续奔跑状态", ["Entity";
this.Lie?.Entity.Id], ["Running", t])
    }
    AddTimeAccumulation(t)
    {
        this.XC1() ? (this.Cce += t; this.ZSc += t) : this.ClearTimeAccumulation()
    }
    ClearTimeAccumulation()
    {
        this.Cce = 0;
        this.ZSc = 0
    }
    ResetAutoMovingState(t)
    {
        this.ClearTimeAccumulation();
        this.SetAutoMovingState(!1), t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 43, "打断自动持续奔跑", ["Entity";
this.Lie?.Entity.Id], ["context", t])
    }
    DeepCopy(t)
    {
        this.Cce = t.Cce;
        this.ZSc = t.ZSc;
        this.InAirTime = t.InAirTime;
        this.SetAutoMovingState(t.GetAutoMovingState())
    }
    IsStartEnter()
    {
        return this.hCc
    }
    ClearStartEnter()
    {
        this.hCc = !1
    }
    CheckTimeDuration()
    {
        return this.ZSc > this.r1t
    }
    GetCurrentTime()
    {
        return this.Cce
    }
    GetDuration()
    {
        return this.r1t
    }
    XC1()
    {
        if (this.QC1 && 0 < this.QC1.length)
            for (const t of this.QC1)
                if (this.$zo?.HasBuff(t)) return !1;
        if (this.KC1 && 0 < this.KC1.length)
            for (const i of this.KC1)
                if (this.Lie?.HasTag(i)) return !1;
        return !0
    }
    lCc(t)
    {
        t && !this.Lie?.HasTag(-69562997) && this.Lie?.AddTag(-69562997), !t && this.Lie?.HasTag(-69562997) && this.Lie?.RemoveTag(-69562997)
    }
}
class MoveInputSimButtonLogic
{
    constructor()
    {
        this.LVg = .8;
        this.wVg = .1;
        this.PVg = 22.5;
        this.bHg = 50;
        this.LHg = 0;
        this.AVg = 0;
        this.wHg = 0;
        this.DVg = void 0;
        this.rut = -1;
        this.UVg = !0;
        this.tZ = !1;
        this.djg = !0;
        this.xVg = !1
    }
    Init(t)
    {
        this.tZ || (t ? (this.DVg = t; this.tZ = !0; this.LVg = CommonParamById_1.configCommonParamById.GetFloatConfig("MoveInputSimButtonEvent_CheckAxis") ?? this.LVg; this.wVg = CommonParamById_1.configCommonParamById.GetFloatConfig("MoveInputSimButtonEvent_CheckHold") ?? this.wVg; this.PVg = CommonParamById_1.configCommonParamById.GetFloatConfig("MoveInputSimButtonEvent_CheckYaw") ?? this.PVg; this.bHg = CommonParamById_1.configCommonParamById.GetFloatConfig("MoveInputSimButtonEvent_CheckYawForKeyboard") ?? this.bHg) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 98, "[MoveInputSimButtonLogic.Init] 缺少初始化参数"))
    }
    Reset()
    {
        this.djg = !0;
        this.rut = -1;
        this.UVg = !0;
        this.xVg = !1
    }
    S80(t, i, e)
    {
        if (this.tZ)
        {
            if (-1 === this.rut)
            {
                if (t > this.LVg && this.UVg)
                {
                    if (Info_1.Info.IsInKeyBoard() && this.djg) return void(this.djg = !1);
                    this.UVg = !1;
                    this.rut = e;
                    this.AVg = i;
                    this.wHg = i;
                    this.LHg = Info_1.Info.IsInKeyBoard() ? this.bHg : this.PVg;
                    this.DVg.push(new InputEvent(InputEnums_1.EInputAction.移动输入按键事件, 1, e, -1, i))
                }
            }
            else this.djg = !0, Math.abs(i - this.AVg) > this.LHg || t <= this.LVg ? (this.rut = -1; this.DVg.push(new InputEvent(InputEnums_1.EInputAction.移动输入按键事件, 2, e, -1; this.wHg))) : e - this.rut > this.wVg && (this.wHg = i; this.DVg.push(new InputEvent(InputEnums_1.EInputAction.移动输入按键事件, 3, e, -1, i)));
            this.UVg || (this.UVg = t <= this.LVg)
        }
    }
    EmitByAxisMap(t)
    {
        var i = t.get(InputEnums_1.EInputAxis.MoveForward) ?? 0;
        t = t.get(InputEnums_1.EInputAxis.MoveRight) ?? 0;
        if (0 === i && 0 === t)
        {
            if (this.xVg) return;
            this.xVg = !0
        }
        else this.xVg = !1;
        var e = Math.min(Math.sqrt(i * i + t * t), 1);
        t = Math.atan2(t, i) * MathCommon_1.MathCommon.RadToDeg;
        this.S80(e, t, Time_1.Time.WorldTimeSeconds)
    }
}
exports.MoveInputSimButtonLogic = MoveInputSimButtonLogic;
class AutomaticFlightData
{
    constructor(t)
    {
        this.MinFlySpeed = void 0;
        this.NormalFlySpeed = void 0;
        this.MaxFlySpeed = void 0;
        this.SpeedTransitionCurve = void 0;
        this.ForwardAxisResponseValue = void 0;
        this.BackwardAxisResponseValue = void 0;
        this.ForwardSkill = void 0;
        this.BackwardSkill = void 0;
        this.CurrentSkill = void 0;
        this.FlySpeed = void 0;
        this.LastFlySpeed = void 0;
        this.TargetFlySpeed = void 0;
        this.LastState = 0;
        this.CurrentState = 0;
        this.MinFlySpeed = t.低飞行速度;
        this.NormalFlySpeed = t.标准飞行速度;
        this.MaxFlySpeed = t.高飞行速度;
        this.SpeedTransitionCurve = t.速度过渡曲线;
        this.ForwardAxisResponseValue = t.前向轴输入响应比例;
        this.BackwardAxisResponseValue = 0 < t.后向轴输入响应比例 ? -t.后向轴输入响应比例 : t.后向轴输入响应比例;
        this.ForwardSkill = t.前向轴输入响应技能;
        this.BackwardSkill = t.后向轴输入响应技能
    }
}
class CameraDrivenAutoFlightData
{
    constructor()
    {
        this.AutoFlightEnableTime = 0;
        this.AutoFlightStartAngleTolerance = 0;
        this.AutoFlightFinishAngleTolerance = 0;
        this.AutoFlightInputAngleMin = 0;
        this.AutoFlightInputAngleMax = 0;
        this.AutoFlightInputMin = 0;
        this.AutoFlightInputMax = 0
    }
}
class CameraFollowInputConfig
{
    constructor()
    {
        this.TriggerTagId = 0;
        this.ForwardAngle = CAMERA_FOLLOW_FORWARD_ANGLE;
        this.FirstPersonTagList = [];
        this.ForbidRotationTagList = [];
        this.DashInForwardAngle = !0
    }
    Init(i, t)
    {
        this.TriggerTagId = t;
        this.ForwardAngle = i.ForwardAngle;
        this.DashInForwardAngle = i.DashInForwardAngle;
        for (let t = 0; t < i?.FirstPersonTagList.GameplayTags.Num(); t++) this.FirstPersonTagList.push(i.FirstPersonTagList.GameplayTags.Get(t).TagId);
        for (let t = 0; t < i?.ForbidRotationTagList.GameplayTags.Num(); t++) this.ForbidRotationTagList.push(i.ForbidRotationTagList.GameplayTags.Get(t).TagId);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 43, "初始化第一人称Config成功", ["TriggerTagId";
this.TriggerTagId], ["ForwardAngle";
this.ForwardAngle], ["FirstPersonTagList";
this.FirstPersonTagList], ["ForbidRotationTagList";
this.ForbidRotationTagList])
    }
}
let CharacterInputComponent = CharacterInputComponent_1 = class CharacterInputComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.cie = Rotator_1.Rotator.Create();
        this.e7o = Quat_1.Quat.Create();
        this.k6r = Quat_1.Quat.Create();
        this.Hte = void 0;
        this.pZo = void 0;
        this.Lie = void 0;
        this.mBe = void 0;
        this.tRr = void 0;
        this.Gce = void 0;
        this.rJo = void 0;
        this.F6r = void 0;
        this.V6r = void 0;
        this.Bhh = void 0;
        this.Gjd = void 0;
        this.H6r = new Array;
        this.o4S = new Set;
        this.j6r = new Array;
        this.QMe = new Map;
        this.XMe = void 0;
        this.W6r = Vector_1.Vector.Create();
        this.p_E = Vector_1.Vector.Create();
        this.v_E = void 0;
        this.S6M = 0;
        this.K6r = Vector_1.Vector.Create();
        this.Q6r = Vector_1.Vector.Create();
        this.t6c = !1;
        this.awd = !1;
        this.X6r = INVALID_INPUT_TIME;
        this.weS = !1;
        this.beS = !1;
        this.uu1 = new Map;
        this.Rne = void 0;
        this.Y6r = !1;
        this.J6r = void 0;
        this.z6r = 0;
        this.Ukl = !1;
        this.Akl = void 0;
        this.Dkl = !1;
        this.Rkl = !1;
        this.Pkl = 0;
        this.Z6r = 0;
        this.e8r = 0;
        this.t8r = 0;
        this.bzg = 0;
        this.BJe = (t, i, e) =>
        {
            this.tRr && interruptAutoMoving.some(t => this.tRr.HasSkillGenre(i, t)) && this.InterruptAutoMoving("技能类型属于0/1/2/3/4/5/7/8/9")
        };
        this.PPr = (t, i) =>
        {
            this.SetCharacterController(i), InputController_1.InputController.AddInputHandler(this)
        };
        this.xPr = (t, i) =>
        {
            this.H6r.length = 0;
            this.j6r.length = 0;
            this.QMe.clear();
            this.SetCharacterController(void 0), InputController_1.InputController.RemoveInputHandler(this)
        };
        this.DVr = () =>
        {
            this.i8r(0)
        };
        this.o8r = t =>
        {
            this.r8r("CharOnRoleDrownInjure")
        };
        this._7_ = (t, i) =>
        {
            this.Bhh && (0 !== i ? (t = t.GetComponent(325)?.GetMorphBpInputComp(i); this.Bhh.SetBpInputComp(t); this.Gjd?.SetEnable(!1)) : (this.Bhh.ResetBpInputComp(); this.Gjd?.SetEnable(!0)))
        };
        this.I3r = (t, i) =>
        {
            t?.Valid && (t = t.GetComponent(71))?.Valid && (this.weS = t.IsJumpPressing; this.beS = t.IsDropPressing)
        };
        this.n8r = this.s8r.bind(this);
        this.fPa = !1;
        this.W$a = new Set;
        this.ZQa = !1;
        this.fZt = t =>
        {
            this.ZQa !== t && (this.ZQa = t) && this.QMe.clear()
        };
        this.a8r = [];
        this.h8r = Quat_1.Quat.Create();
        this.vdy = Vector_1.Vector.Create();
        this.cv0 = Vector_1.Vector.Create();
        this.l8r = void 0;
        this._8r = void 0;
        this.u8r = void 0;
        this.c8r = void 0;
        this.m8r = void 0;
        this.d8r = void 0;
        this.C8r = void 0;
        this.g8r = void 0;
        this.f8r = void 0;
        this.p8r = void 0;
        this.v8r = void 0;
        this.M8r = void 0;
        this.E8r = void 0;
        this.S8r = void 0;
        this.S7g = !1;
        this.M7g = void 0;
        this.E7g = void 0;
        this.tHv = void 0;
        this.OnEnableMoveAxisToButton = t =>
        {
            this.S7g = t
        };
        this.Hxp = !1;
        this._J0 = [];
        this.uJ0 = new Map;
        this.Wxp = !1;
        this.Kxp = !1;
        this.Qxp = void 0;
        this.ydy = !1;
        this.Sdy = !1;
        this.Mdy = !1;
        this.olc = void 0;
        this.Jze = () =>
        {
            this.InterruptAutoMoving("角色死亡", !0)
        };
        this.AMe = t =>
        {
            "LevelA" !== t.PlotLevel && "LevelB" !== t.PlotLevel && "LevelC" !== t.PlotLevel || this.InterruptAutoMoving("进入剧情", !0)
        };
        this.Duc = t =>
        {
            t || this.nlc.ResetAutoMovingState("退出自动奔跑模式")
        };
        this.YC1 = t =>
        {
            var i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(t);
            i && !i.AllowAutoMoving && this.InterruptAutoMoving("打开了UI" + t)
        };
        this.cdu = (t, i, e) =>
        {
            e !== CameraModel_1.MAIN_CAMERA || 1 !== t && 3 !== t && 4 !== t && 5 !== t || this.InterruptAutoMoving("CameraModeChange:" + t)
        };
        this.jT1 = 0;
        this.HT1 = 0;
        this.apC = !1;
        this.Isp = !1;
        this.AAp = void 0;
        this.hpC = void 0;
        this.lpC = Vector_1.Vector.Create();
        this.TmE = void 0
    }
    static get Dependencies()
    {
        return [3]
    }
    get IsLocalInput()
    {
        return this.t6c
    }
    set IsLocalInput(t)
    {
        this.t6c = t
    }
    get IsJumpPressing()
    {
        return this.weS
    }
    get IsDropPressing()
    {
        return this.beS
    }
    GetPriority()
    {
        return 0
    }
    GetInputFilter()
    {
        return this.XMe
    }
    HandlePressEvent(t, i)
    {
        if (ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t))
        {
            this.H6r.push(new InputEvent(t, 1, i));
            for (const e of this.o4S) try
            {
                e.OnInputPress(t, i)
            }
            catch (t)
            {
                t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Input", 18, "角色输入按下观察器执行异常", t, ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Input", 18, "角色输入按下观察器执行异常", ["error", t])
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "该战斗输入被禁用，不执行按下操作", ["action", t])
    }
    ForcePushPressEvent(t, i)
    {
        this.H6r.push(new InputEvent(t, 1, i))
    }
    HandleReleaseEvent(t, i)
    {
        if (ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t))
        {
            this.H6r.push(new InputEvent(t, 2, i)), CharacterInputComponent_1.T8r.set(t, !1);
            for (const e of this.o4S) try
            {
                e.OnInputRelease(t, i)
            }
            catch (t)
            {
                t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Input", 18, "角色输入抬起观察器执行异常", t, ["error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Input", 18, "角色输入抬起观察器执行异常", ["error", t])
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "该战斗输入被禁用，不执行放开操作", ["action", t])
    }
    HandleHoldEvent(t, i)
    {
        ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) ? this.H6r.push(new InputEvent(t, 3, i)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "该战斗输入被禁用，不执行长按操作", ["action", t])
    }
    AddInputObserver(t)
    {
        this.o4S.add(t)
    }
    RemoveInputObserver(t)
    {
        this.o4S.delete(t)
    }
    HandleInputAxis(t, i)
    {
        let e = i;
        if (Info_1.Info.IsInKeyBoard()) switch (t)
        {
            case InputEnums_1.EInputAxis.LookUp:
            case InputEnums_1.EInputAxis.Turn:
            case InputEnums_1.EInputAxis.Zoom:
                e /= Time_1.Time.DeltaTimeSeconds
        }
        this.QMe.set(t, e)
    }
    ClearInputAxis(t; i = !1)
    {
        Info_1.Info.AxisInputOptimize && (t || (i ? (this.QMe.delete(InputEnums_1.EInputAxis.MoveForward); this.QMe.delete(InputEnums_1.EInputAxis.MoveRight)) : this.QMe.clear()); this.fPa = t)
    }
    ClearSingleAxisInput(t, i)
    {
        Info_1.Info.AxisInputOptimize && (i ? this.W$a.add(t) : this.QMe.has(t) && this.QMe.set(t, 0))
    }
    PreProcessInput(t, i)
    {
        if (Info_1.Info.AxisInputOptimize)
        {
            if (this.fPa && (this.fPa = !1; this.QMe.clear()), 0 < this.W$a.size)
            {
                for (const e of this.W$a) this.QMe.has(e) && this.QMe.delete(e);
                this.W$a.clear()
            }
        }
        else this.QMe.clear()
    }
    PostProcessInput(s, t)
    {
        this.L8r();
        this.I7g(), CharacterInputComponent_1.x0l.Start();
        const h = new Array;
        if (this.H6r.forEach((t, i) =>
            {
                var e = this.R8r(s, t);
                e && 0 !== e.CommandType && h.push(new InputCommand(t.Action, t.State, t.Time, e, i))
            }), CharacterInputComponent_1.x0l.Stop(), 0 < this.a8r.length)
        {
            let t = this.H6r.length;
            for (const r of this.a8r)
            {
                var i = this.R8r(s, r);
                i && h.push(new InputCommand(r.Action, r.State, r.Time, i, t)), t++
            }
            this.a8r.length = 0
        }
        var e = this.U8r(h);
        this.D8r();
        this.A8r(e);
        this.H6r.length = 0;
        3 === e?.State && CharacterInputComponent_1.T8r.set(e.Action, !0), void 0 !== e && (ModelManager_1.ModelManager.SundryModel.SceneCheckOn && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 6, "ReceiveInput", ["BestInputCommand", JSON.stringify(e)]); this.P8r(e, "PostProcessInput"))
    }
    TestActionInput(t, i, e)
    {
        t = new InputEvent(t, i, e);
        this.a8r.push(t)
    }
    R8r(t, i)
    {
        let e = void 0;
        switch (i.State)
        {
            case 1:
                this.x8r(i.Action, i.Time, i.MoveInputYaw);
                e = this.w8r(i.Action, i.Time, i.MoveInputYaw);
                break;
            case 2:
                this.B8r(i.Action, i.Time, i.MoveInputYaw);
                e = this.b8r(i.Action, i.Time, i.MoveInputYaw);
                break;
            case 3:
                if (!this.q8r(i.Action, i.Time, t)) return void(i.Action = InputEnums_1.EInputAction.None);
                e = this.G8r(i.Action, i.Time, i.MoveInputYaw)
        }
        return e
    }
    A8r(t)
    {
        const e = this.N8r();
        s = t ? t.Index : -1;
        this.H6r.forEach((t, i) =>
        {
            i !== s && t.Action !== InputEnums_1.EInputAction.None && this.O8r(t.Action, t.State) !== ZERO_TIME && this.j6r.push(new InputCache(t.Action, t.State, t.Time, e, 0, -1, t.MoveInputYaw))
        })
    }
    SetMoveVectorCache(t, i)
    {
        this.K6r.DeepCopy(t);
        this.K6r.Normalize();
        this.Q6r.DeepCopy(i);
        this.Q6r.Normalize()
    }
    ResetMoveVectorCache()
    {
        this.K6r.Reset();
        this.Q6r.Reset()
    }
    SetCharacterController(t)
    {
        this.V6r = t
    }
    get CharacterController()
    {
        return this.V6r
    }
    get Character()
    {
        return this.F6r
    }
    SetCharacter(t)
    {
        this.F6r = t
    }
    GetMoveVectorCache()
    {
        return this.W6r
    }
    SetMoveInputOuterRingEnabled(t)
    {
        t ? ++this.S6M : this.S6M = Math.max(0; this.S6M - 1);
        this.Entity.GetComponent(107)?.SetMoveInputGaitSwitchEnabled(0 === this.S6M)
    }
    IsMoveInputOuterRingEnabled()
    {
        return 0 < this.S6M
    }
    GetMoveDirectionCache()
    {
        return this.K6r
    }
    GetWorldMoveDirectionCache()
    {
        return this.Hte.IsAutonomousProxy && this.y_E(this.K6r; this.Q6r);
        this.Q6r
    }
    TryGetManualWorldMoveDirection(t)
    {
        return !(!this.Hte?.IsAutonomousProxy || this.t6c || this.Y6r || this.Ukl || this.Gce?.MoveController.IsMoving() || this.W6r.IsNearlyZero() && (this.olc?.GetAutoMovingState() || this.Lie?.HasTag(1336868783)) || (this.cv0.DeepCopy(this.W6r); this.cv0.Normalize() && !1 !== this.Gce?.CanResponseInput() ? this.y_E(this.cv0, t) : t.Reset(), 0))
    }
    y_E(t, i)
    {
        var e, s;
        this.Edy() ? (this.vdy.DeepCopy(t); this.Sdy && (this.vdy.X = -this.vdy.X); this.Mdy && (this.vdy.Y = -this.vdy.Y); this.cie.DeepCopy(this.Hte.ActorRotationProxy), GravityUtils_1.GravityUtils.GetQuatFromRotatorAndGravityForActor(this.Hte; this.cie; this.h8r); this.h8r.RotateVector(this.vdy, i)) : (ControllerHolder_1.ControllerHolder.CameraController.GetCameraRotation(this.cie), GravityUtils_1.GravityUtils.GetQuatFromRotatorAndGravityForActor(this.Hte; this.cie; this.h8r); this.rJo?.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection && (s = (e = ModelManager_1.ModelManager.CameraModel?.MainModel.FightCamera?.LogicComponent)?.TargetEntity) && this.GetNewQuatInLockMode(s, e.TargetSocketName; this.h8r); this.h8r.RotateVector(t, i))
    }
    GetMoveVector(t)
    {
        this.Y6r ? t.Reset() : (t.X = this.QueryInputAxis(InputEnums_1.EInputAxis.MoveForward) ?? 0; t.Y = this.QueryInputAxis(InputEnums_1.EInputAxis.MoveRight) ?? 0; t.Z = 0)
    }
    GetMoveDirection(t)
    {
        this.GetMoveVector(t), t.Normalize()
    }
    GetCameraInput()
    {
        let t = this.QueryInputAxis(InputEnums_1.EInputAxis.Turn) ?? 0;
        i = this.QueryInputAxis(InputEnums_1.EInputAxis.LookUp) ?? 0;
        var e;
        return 0 === t && 0 === i && Info_1.Info.IsInGamepad() && (e = ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData)?.ControlCameraByMoveAxis && (t = e.GetInputAxis(InputEnums_1.EInputAxis.MoveRight); i = -e.GetInputAxis(InputEnums_1.EInputAxis.MoveForward)), [t, i]
    }
    HasCameraInput(t = MathUtils_1.MathUtils.KindaSmallNumber)
    {
        return !MathUtils_1.MathUtils.IsNearlyZero(this.QueryInputAxis(InputEnums_1.EInputAxis.Turn) ?? 0, t) || !MathUtils_1.MathUtils.IsNearlyZero(this.QueryInputAxis(InputEnums_1.EInputAxis.LookUp) ?? 0, t)
    }
    GetZoomInput()
    {
        return this.QueryInputAxis(InputEnums_1.EInputAxis.Zoom) ?? 0
    }
    QueryInputAxis(t)
    {
        return this.QMe.get(t)
    }
    ClearMoveVectorCache()
    {
        this.W6r.Reset();
        this.K6r.Reset();
        this.Q6r.Reset();
        this.X6r = INVALID_INPUT_TIME
    }
    AnimBreakPoint()
    {
        this.k8r() && this.r8r("AnimBreakPoint")
    }
    ClearInputCache(i, e)
    {
        if (0 === i) this.r8r("ClearInputCache");
        else
            for (let t = this.j6r.length - 1; 0 <= t; t--)
            {
                var s = this.j6r[t];
                s.Action !== i || 0 !== s.State && s.State !== e || this.j6r.splice(t, 1)
            }
    }
    OnInitData()
    {
        return this.XMe = new InputFilter_1.InputFilter(InputFilterManager_1.InputFilterManager.CharacterActions, void 0, InputFilterManager_1.InputFilterManager.CharacterAxes, void 0);
        this.W6r.Reset();
        this.S6M = 0;
        this.K6r.Reset();
        this.Q6r.Reset();
        this.Z6r = CommonParamById_1.configCommonParamById.GetIntConfig("MovementDirectionDistanceMin");
        this.e8r = CommonParamById_1.configCommonParamById.GetIntConfig("MovementDirectionDistanceMax");
        this.t8r = CommonParamById_1.configCommonParamById.GetIntConfig("MovementDirectionAngleThreshold");
        this.cJ0(), !0
    }
    OnClear()
    {
        return this.DisableQuadrupedControl(), !(this.S6M = 0)
    }
    OnStart()
    {
        this.Hte = this.Entity.GetComponent(3);
        var t = this.Hte.Actor;
        return this.SetCharacter(t);
        this.V6r && InputController_1.InputController.AddInputHandler(this);
        this.pZo = this.Entity.GetComponent(20);
        this.Lie = this.Entity.GetComponent(229);
        this.mBe = this.Entity.GetComponent(194);
        this.tRr = this.Entity.GetComponent(46);
        this.Gce = this.Entity.GetComponent(197);
        this.rJo = this.Entity.GetComponent(194);
        this.bhh();
        this.Fjd(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharAnimBreakPoint; this.n8r), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkill; this.BJe), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharPossessed; this.PPr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharUnpossessed; this.xPr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.DVr), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CameraModeChanged; this.cdu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.YC1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart; this.AMe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AutoMovingSettingChanged; this.Duc), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.Jze);
        this.Xxp(), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDrownInjure; this.o8r), Info_1.Info.AxisInputOptimize && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowMouseCursor; this.fZt), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_);
        this.F8r(), ModelManager_1.ModelManager.InputModel?.InitInputCommandTransformMap(), !0
    }
    OnEnd()
    {
        this.DisableQuadrupedControl();
        this.qhh();
        this.Njd(), InputController_1.InputController.RemoveInputHandler(this), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharAnimBreakPoint; this.n8r), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkill; this.BJe), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharPossessed; this.PPr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUnpossessed; this.xPr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.DVr), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.RoleOnStateInherit; this.I3r), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged; this.cdu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.YC1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart; this.AMe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AutoMovingSettingChanged; this.Duc), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.Jze);
        this.Yxp(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDrownInjure; this.o8r), Info_1.Info.AxisInputOptimize && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnShowMouseCursor; this.fZt), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged; this._7_);
        this.X6r = INVALID_INPUT_TIME;
        this.H6r.length = 0;
        this.j6r.length = 0;
        this.QMe.clear();
        for (const t of this.o4S) t.OnObserverCleared?.();
        return this.o4S.clear();
        this.V8r();
        this.b7g();
        this.v_E = void 0;
        this.p_E.Reset(), !0
    }
    OnEnable()
    {
        this.TmE && this.Entity.GetComponent(196)?.SetQuadrupedControl(this.TmE)
    }
    OnDisable(t)
    {
        this.TmE && (this.TmE.ResetRuntimeState(); this.Entity.GetComponent(196)?.SetQuadrupedControl(void 0))
    }
    OnTick(t)
    {
        this.Mqu(t);
        this.t6c = !1;
        this.TmE?.BeginUpdate();
        this.Y6r ? (this.H8r(t); this.bzg = 0) : this.apC ? this.kMC(t) : (this.i8r(t); this.Ukl && this.xkl(t));
        this.TmE?.EndUpdate(t)
    }
    Mqu(t)
    {
        if (0 !== this.j6r.length)
        {
            var i = t * TimeUtil_1.TimeUtil.Millisecond * (ModelManager_1.ModelManager.CharacterModel?.InverseSelfCenteredTimeDilation ?? 1);
            for (const e of this.j6r) e.AccumulateTime += i
        }
    }
    F8r()
    {
        this.l8r = this.j8r(-469423249, InputEnums_1.EInputAction.跳跃);
        this._8r = this.j8r(766688429, InputEnums_1.EInputAction.攀爬);
        this.u8r = this.j8r(-542518289, InputEnums_1.EInputAction.攻击);
        this.c8r = this.j8r(581080458, InputEnums_1.EInputAction.闪避);
        this.m8r = this.j8r(-541178966, InputEnums_1.EInputAction.技能1);
        this.d8r = this.j8r(-1802431900, InputEnums_1.EInputAction.幻象1);
        this.C8r = this.j8r(-732810197, InputEnums_1.EInputAction.大招);
        this.g8r = this.j8r(-1752099043, InputEnums_1.EInputAction.幻象2);
        this.f8r = this.j8r(-1216591977, InputEnums_1.EInputAction.切换角色1);
        this.p8r = this.j8r(-1199814358, InputEnums_1.EInputAction.切换角色2);
        this.v8r = this.j8r(-1183036739, InputEnums_1.EInputAction.切换角色3);
        this.M8r = this.j8r(-2140742267, InputEnums_1.EInputAction.锁定目标);
        this.E8r = this.j8r(-1013832153, InputEnums_1.EInputAction.瞄准);
        this.S8r = this.W8r(1616400338, [InputEnums_1.EInputAxis.MoveForward, InputEnums_1.EInputAxis.MoveRight])
    }
    j8r(t, e)
    {
        return this.Lie.ListenForTagAddOrRemove(t, (t, i) =>
        {
            i ? this.XMe.BlockActions.add(e) : this.XMe.BlockActions.delete(e)
        })
    }
    W8r(t, s)
    {
        return this.Lie.ListenForTagAddOrRemove(t, (t, i) =>
        {
            for (const e of s) i ? this.XMe.BlockAxes.add(e) : this.XMe.BlockAxes.delete(e)
        })
    }
    V8r()
    {
        this.l8r.EndTask();
        this._8r.EndTask();
        this.u8r.EndTask();
        this.c8r.EndTask();
        this.m8r.EndTask();
        this.d8r.EndTask();
        this.C8r.EndTask();
        this.g8r.EndTask();
        this.f8r.EndTask();
        this.p8r.EndTask();
        this.v8r.EndTask();
        this.M8r.EndTask();
        this.E8r.EndTask();
        this.S8r.EndTask()
    }
    K8r()
    {
        return this.Gce?.CharacterMovement?.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_LEISURE && (this.Entity.GetComponent(37)?.LockRotator ?? !1)
    }
    SetInputAngleRanges(t)
    {
        this.v_E = t && 0 < t.length ? t : void 0
    }
    ApplyInputAngleRanges(t, i)
    {
        i.DeepCopy(t);
        var e = this.TmE?.ControlsInputRanges ? this.TmE.InputRanges : this.v_E;
        this.Hte && e && !i.IsNearlyZero() && this.ZXy(t, i, e)
    }
    static eYy(t, i, e)
    {
        return i <= e ? i <= t && t <= e : i <= t || t <= e
    }
    static tYy(t, i)
    {
        t = Math.abs(t - i);
        return Math.min(t, 360 - t)
    }
    ZXy(t, i, e)
    {
        var s;
        h = this.Hte.ActorForwardProxy;
        r = this.Hte.ActorUpProxy;
        n = (MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(h, t, r) % 360 + 360) % 360;
        for (const a of e)
            if (CharacterInputComponent_1.eYy(n, a.PassRange[0], a.PassRange[1])) return CharacterInputComponent_1.eYy(n, a.ClampRange[0], a.ClampRange[1]) ? void 0 : (s = CharacterInputComponent_1.tYy(n, a.ClampRange[0]) <= CharacterInputComponent_1.tYy(n, a.ClampRange[1]) ? a.ClampRange[0] : a.ClampRange[1], void h.RotateAngleAxis(s <= 180 ? s : s - 360, r, i))
    }
    S_E(t, i; e = 0)
    {
        this.TmE?.ControlsInputRanges && 0 === e && this.RmE(t, e), 0 !== e ? this.p_E.DeepCopy(t) : this.ApplyInputAngleRanges(t; this.p_E);
        this.Hte.SetInputDirect(this.p_E, i, e)
    }
    i8r(t)
    {
        let i = Vector_1.Vector.ZeroVectorProxy;
        if (this.Lie?.Valid && this.mBe.Valid)
            if (this.Lie.HasTag(1996624497))(i = this.GetWorldMoveDirectionCache()).IsNearlyZero() && (this.Lie.HasTag(1336868783) || this.nlc.GetAutoMovingState()) && (i = this.Hte.InputDirectProxy).IsNearlyZero() && (i = this.Hte.ActorForwardProxy);
        this.S_E(i, !0);
        this.K8r() ? this.Hte.SetInputFacing(this.Hte.ActorForwardProxy) : this.Q8r();
        else
        {
            var e;
            if (this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb ? (this.t6c = !0; i = this.GetMoveDirectionCache(); this._Cc(i, t); this.nlc.GetAutoMovingState() && (i = Vector_1.Vector.ForwardVectorProxy)) : this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.MechJetFlight ? (this.t6c = !0; i = this.GetMoveDirectionCache()) : this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar ? (this.t6c = !0; this.cz.DeepCopy(this.GetMoveVectorCache()); 0 === GameSettingsManager_1.GameSettingsManager.GetCurrentValueSafely(GameSettingsDefine_1.EFunction.FlyControlMode) && (this.cz.X = -this.cz.X), 1 < (e = i.SizeSquared()) && this.cz.DivisionEqual(Math.sqrt(e)); i = this.cz; this.InterruptAutoMoving("翱翔状态")) : this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.FlowerFlying ? (this.t6c = !0; this.cz.DeepCopy(this.GetMoveVectorCache()), 1 < (e = this.cz.SizeSquared()) && this.cz.DivisionEqual(Math.sqrt(e)); i = this.cz) : (i = this.GetWorldMoveDirectionCache(); this._Cc(i, t); e = this.nlc.GetAutoMovingState(), i.IsNearlyZero() && (this.Lie.HasTag(1336868783) || e) && ((i = this.Hte.InputDirectProxy).IsNearlyZero() && (i = this.Hte.ActorForwardProxy), e) && (this.zC1(this.fz); this.fz.IsNearlyZero() || (this.fz.Normalize(), i.DeepCopy(this.fz))), i.IsNearlyZero() || (FormationDataController_1.FormationDataController.GlobalIsInFight || !e && !ModelManager_1.ModelManager.BattleUiModel?.FormationData?.AutoSprintSettingEnable) && !this.CheckAutoSprintTag() ? this.jT1 = 0 : this.JC1(e, t)), !this.TmE?.ControlsInputRanges && this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Stand && this.rJo?.IsWalkMode)
                if (i.IsNearlyZero()) this.bzg = STAND_INPUT_DELAY;
                else if (0 < this.bzg && (this.bzg -= t, !i.IsNearlyZero()) && Vector_1.Vector.DotProduct(this.Hte.ActorForwardProxy, i) < STAND_INPUT_TURN_THRESHOLD) return void this.Hte.SetInputFacing(i);
            if (this.S_E(i, !this.t6c; this.t6c ? 1 : 0); this.Hte.UseControllerRotation) this.Hte.SetInputFacing(this.Hte.Actor.Controller.GetActorForwardVector(), !0);
            else switch (this.mBe.PositionState)
            {
                case CharacterUnifiedStateTypes_1.ECharPositionState.Ground:
                    this.X8r();
                    break;
                case CharacterUnifiedStateTypes_1.ECharPositionState.Air:
                    this.mBe.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.WalkOnAir ? this.X8r() : this.Q8r();
                    break;
                case CharacterUnifiedStateTypes_1.ECharPositionState.Water:
                    this.Q8r();
                    break;
                case CharacterUnifiedStateTypes_1.ECharPositionState.Floating:
                case CharacterUnifiedStateTypes_1.ECharPositionState.MechAllTerrain:
                case CharacterUnifiedStateTypes_1.ECharPositionState.FlowerAllTerrain:
                    this.X8r()
            }
        }
        else i = this.GetWorldMoveDirectionCache();
        this.S_E(i, !0);
        this.Q8r()
    }
    CheckAutoSprintTag()
    {
        return this.Lie?.HasTag(-1752974e3) ?? !1
    }
    CheckAutoSprintTagImmediately()
    {
        return this.Lie?.HasTag(547623679) ?? !1
    }
    H8r(t)
    {
        var i;
        this.Lie?.Valid && this.pZo?.Valid && (this.Lie.HasTag(1616400338) || (this.mBe.PositionState !== CharacterUnifiedStateTypes_1.ECharPositionState.Air ? Log_1.Log.CheckError() && Log_1.Log.Error("Input", 30, "错误的位置状态") : void 0 === this.J6r ? Log_1.Log.CheckError() && Log_1.Log.Error("Input", 30, "自动飞行模式配置无效") : (this.J6r && ((i = this.QueryInputAxis(InputEnums_1.EInputAxis.MoveForward)) > this.J6r.ForwardAxisResponseValue ? (this.J6r.CurrentState = 2; this.J6r.LastFlySpeed = this.J6r.TargetFlySpeed; this.J6r.TargetFlySpeed = this.J6r.MaxFlySpeed; this.Gce.SetMaxSpeed(this.J6r.MaxFlySpeed), 0 < this.J6r.ForwardSkill && this.tRr.BeginSkill(this.J6r.ForwardSkill,
        {
            Target: this.Entity,
            Reason: "EAutomaticFlightState.Max"
        }) && (this.J6r.CurrentSkill = this.J6r.ForwardSkill)) : i < this.J6r.BackwardAxisResponseValue ? (this.J6r.CurrentState = 1; this.J6r.LastFlySpeed = this.J6r.TargetFlySpeed; this.J6r.TargetFlySpeed = this.J6r.MinFlySpeed; this.Gce.SetMaxSpeed(this.J6r.MinFlySpeed), 0 < this.J6r.BackwardSkill && this.tRr.BeginSkill(this.J6r.BackwardSkill,
        {
            Target: this.Entity,
            Reason: "EAutomaticFlightState.Min"
        }) && (this.J6r.CurrentSkill = this.J6r.BackwardSkill)) : (this.J6r.CurrentState = 0; this.J6r.LastFlySpeed = this.J6r.TargetFlySpeed; this.J6r.TargetFlySpeed = this.J6r.NormalFlySpeed; this.Gce.SetMaxSpeed(this.J6r.NormalFlySpeed), void 0 !== this.J6r.CurrentSkill && (this.tRr.EndSkill(this.J6r.CurrentSkill, "EAutomaticFlightState.Normal"); this.J6r.CurrentSkill = void 0))); this.J6r.LastState !== this.J6r.CurrentState && (this.z6r = 0); this.J6r.LastState = this.J6r.CurrentState; this.z6r += t * MathUtils_1.MathUtils.MillisecondToSecond; i = this.J6r.SpeedTransitionCurve.GetVectorValue(this.z6r).X; this.J6r.FlySpeed = MathUtils_1.MathUtils.Lerp(this.J6r.LastFlySpeed; this.J6r.TargetFlySpeed, i); this.Hte.ActorForwardProxy.Multiply(this.J6r.FlySpeed; this.cz); this.Gce.SetForceSpeed(this.cz))))
    }
    xkl(t)
    {
        var i, e;
        this.Dkl = !1;
        this.Akl && (this.Hte.InputDirectProxy.IsNearlyZero(MathUtils_1.MathUtils.KindaSmallNumber) ? (i = this.QueryInputAxis(InputEnums_1.EInputAxis.Turn) ?? 0, MathUtils_1.MathUtils.IsNearlyZero(i; this.Akl.AutoFlightStartAngleTolerance) || this.Rkl || (this.Rkl = !0); this.Rkl && (i = CameraUtility_1.CameraUtility.GetYawInGravity(this.Hte.ActorRotationProxy); e = CameraUtility_1.CameraUtility.GetYawInGravity(CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.DesiredCamera.ArmRotation); i = MathUtils_1.MathUtils.WrapAngle(i - e), MathUtils_1.MathUtils.IsNearlyZero(i; this.Akl.AutoFlightFinishAngleTolerance) ? (this.Pkl = 0; this.Rkl = !1) : (this.Pkl += t; this.Pkl < this.Akl.AutoFlightEnableTime || (this.Dkl = !0; e = MathUtils_1.MathUtils.RangeClamp(Math.abs(i); this.Akl.AutoFlightInputAngleMin; this.Akl.AutoFlightInputAngleMax; this.Akl.AutoFlightInputMin; this.Akl.AutoFlightInputMax); this.Hte.SetInputDirectByNumber(this.Hte.InputDirectProxy.X, e * (0 < i ? -1 : 1), 0, 1))))) : (this.Pkl = 0; this.Rkl = !1))
    }
    X8r()
    {
        var t;
        this.mBe.DirectionState === CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection && (t = CameraController_1.CameraController.MainModel.FightCamera.GetComponent(5); this.mBe.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Sprint) && t?.TargetEntity && t?.IsTargetLocationValid && !this.Lie.HasTag(131819029) ? (t.TargetLocation.Subtraction(this.Hte.ActorLocationProxy; this.cz); this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Stand || GravityUtils_1.GravityUtils.GetAngleOffsetInGravityAbsForActor(this.Hte; this.Hte.ActorForwardProxy; this.cz) > FACING_INPUT_THRESHOLD_IN_LOCK_MODE ? this.Hte.SetInputFacing(this.cz, !0) : this.Hte.SetInputFacing(this.Hte.ActorForwardProxy, !0)) : this.Q8r(!1)
    }
    Q8r(t = !0)
    {
        this.Edy() ? this.Hte.SetInputFacing(this.Hte.ActorForwardProxy, t) : this.Hxp ? this.zxp() : this.t6c ? this.Hte.SetInputFacing(this.Hte.ActorForwardProxy, t) : GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(this.Hte; this.Hte.InputDirectProxy) > MathUtils_1.MathUtils.SmallNumber ? this.Hte.SetInputFacing(this.Hte.InputDirectProxy, t) : t && this.Hte.SetInputFacing(this.Hte.ActorForwardProxy, t)
    }
    q8r(t, i, e)
    {
        var [s, h] = this.GetHoldConfig(t);
        return h !== NULL_CONFIG_TIME && !(i < h || !s && (CharacterInputComponent_1.T8r.has(t) && CharacterInputComponent_1.T8r.get(t) || !(h < i - e * (ModelManager_1.ModelManager.CharacterModel?.InverseSelfCenteredTimeDilation ?? 1))))
    }
    L8r()
    {
        this.GetMoveVector(this.W6r), 0 < this.S6M && !this.W6r.IsNearlyZero() && this.Y8r(this.W6r) && this.W6r.Normalize();
        this.Y8r(this.W6r) ? Time_1.Time.SystemNow - this.X6r > MOVE_VECTOR_CACHE_TIME && (this.K6r.DeepCopy(this.W6r); this.K6r.Normalize(); this.X6r = INVALID_INPUT_TIME) : (this.K6r.DeepCopy(this.W6r); this.K6r.Normalize(); this.X6r = Time_1.Time.SystemNow)
    }
    iHv()
    {
        var t = InputLayerQueryHelper_1.InputLayerQueryHelper.GetMoveAxisToButtonConfig(this.Entity.Id);
        this.tHv !== t && ((this.tHv = t) ? (this.E7g || (this.E7g = new InputActiveCondition_1.InputActiveCondition(this.Lie; this.Entity.GetComponent(191); this.OnEnableMoveAxisToButton)); this.E7g.SetActiveCondition(t)) : (this.E7g?.Clear(); this.E7g = void 0; this.S7g = !1))
    }
    rHv()
    {
        return this.M7g || (this.M7g = new MoveInputSimButtonLogic; this.M7g.Init(this.H6r));
        this.M7g
    }
    b7g()
    {
        this.E7g && (this.E7g.Clear(); this.E7g = void 0);
        this.tHv = void 0;
        this.S7g = !1;
        this.M7g = void 0
    }
    I7g()
    {
        this.iHv();
        this.S7g && this.rHv().EmitByAxisMap(this.QMe)
    }
    GetNewQuatInLockMode(t, i, e)
    {
        CameraUtility_1.CameraUtility.GetSocketLocation(void 0, i; this.cz, t);
        this.cz.SubtractionEqual(this.Hte.ActorLocationProxy);
        var i = GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(this.Hte; this.cz);
        i < this.Z6r * this.Z6r || (e.Inverse(this.e7o); this.e7o.RotateVector(this.cz; this.cz); t = this.cz.HeadingAngle() * MathUtils_1.MathUtils.RadToDeg, Math.abs(t) > this.t8r) || (i = MathUtils_1.MathUtils.RangeClamp(Math.sqrt(i); this.Z6r; this.e8r, 0, t); this.cie.Set(0, i, 0); this.cie.Quaternion(this.e7o), e.Multiply(this.e7o; this.k6r), e.DeepCopy(this.k6r))
    }
    Y8r(t)
    {
        return Info_1.Info.IsInKeyBoard() ? t.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber) : t.SizeSquared() <= MathUtils_1.MathUtils.Square(RoleGaitStatic_1.RoleGaitStatic.GetWalkOrRunRate())
    }
    D8r()
    {
        for (let t = this.j6r.length - 1; 0 <= t; t--)
        {
            var i = this.j6r[t];
            e = this.O8r(i.Action, i.State);
            i.AccumulateTime > e && this.j6r.splice(t, 1)
        }
    }
    r8r(t)
    {
        this.j6r.length = 0
    }
    k8r()
    {
        if (0 === this.j6r.length) return !1;
        const s = new Array;
        this.j6r.forEach((t, i) =>
        {
            let e = void 0;
            switch (t.State)
            {
                case 1:
                    e = this.w8r(t.Action, t.Time, t.MoveInputYaw);
                    break;
                case 2:
                    e = this.b8r(t.Action, t.Time, t.MoveInputYaw);
                    break;
                case 3:
                    e = this.G8r(t.Action, t.Time, t.MoveInputYaw)
            }
            e && 0 !== e.CommandType && s.push(new InputCommand(t.Action, t.State, t.Time, e, i))
        });
        var t = this.U8r(s);
        return void 0 !== t && (3 === t?.State && CharacterInputComponent_1.T8r.set(t.Action, !0); this.P8r(t, "QueryInputCaches"), !0)
    }
    s8r(t)
    {
        this.F6r && this.F6r.GetEntityIdNoBlueprint() === t && this.k8r() && this.r8r("HandleAnimBreakPoint")
    }
    U8r(t)
    {
        if (0 !== t.length)
        {
            let e = INVALID_PRIORITY;
            s = INVALID_PRIORITY_INDEX;
            return t.forEach((t, i) =>
            {
                t = this.z8r(t.Command);
                t > e && (e = t; s = i)
            }), t[s]
        }
    }
    z8r(t)
    {
        let i = void 0;
        switch (t.CommandType)
        {
            case 0:
                break;
            case 1:
                i = this.Z8r(t.IntValue);
                break;
            default:
                i = InputController_1.InputController.QueryCommandPriority(t.CommandType)
        }
        return i = void 0 === i ? INVALID_PRIORITY : i
    }
    Z8r(t)
    {
        return (this.F6r?.CharacterActorComponent?.Entity?.GetComponent(46)).GetPriority(t)
    }
    P8r(t, i)
    {
        CharacterInputComponent_1.P0l.Start();
        var e = t.Command;
        s = e.CommandType;
        switch (s)
        {
            case 1:
                if (Info_1.Info.IsInGamepad() && t.Action === InputEnums_1.EInputAction.攻击 && 2 === t.State)
                    if (this.GetCommandInterval(3) < EXIT_CLIMB_BLOCK_ATTACK_RELEASE_TIME)
                    {
                        this.RemoveCommandInterval(3);
                        break
                    } this.e9r(e.IntValue, i);
                break;
            case 2:
                this.t9r(e);
                break;
            case 3:
                this.i9r(e);
                this.uu1.set(s, Time_1.Time.WorldTimeSeconds);
                break;
            case 4:
                this.o9r(e);
                break;
            case 5:
                this.r9r(e);
                break;
            case 6:
                this.n9r(e);
                break;
            case 7:
                this.s9r(e.IntValue);
                break;
            case 8:
                this.a9r(e);
                break;
            case 9:
                this.pZo.SendGameplayEventToActor(e.TagValue);
                break;
            case 10:
                this.rja(e);
                break;
            case 12:
                this.PPf(e)
        }
        CharacterInputComponent_1.P0l.Stop()
    }
    t9r(t)
    {
        var i = this.Entity.GetComponent(197);
        i.Valid && (1 === t.IntValue ? (this.weS = !0, i.JumpPress()) : (this.weS = !1, i.JumpRelease()))
    }
    i9r(t)
    {
        this.Entity.GetComponent(38)?.ClimbPress(1 === t.IntValue)
    }
    o9r(t)
    {
        1 === t.IntValue ? this.Entity.CheckGetComponent(194).SprintPress() : this.Entity.CheckGetComponent(194).SprintRelease()
    }
    r9r(t)
    {
        this.Entity.CheckGetComponent(194).SwitchFastSwim(1 === t.IntValue)
    }
    n9r(t)
    {
        this.Entity.CheckGetComponent(194).SwitchFastClimb(1 === t.IntValue)
    }
    a9r(t)
    {
        this.Entity.CheckGetComponent(194).WalkPress()
    }
    rja(t)
    {
        this.Entity.CheckGetComponent(68)?.SetSoarBoostOn(0 < t.IntValue)
    }
    PPf(t)
    {
        this.Gce && (1 === t.IntValue ? (this.beS = !0; this.Gce.OnDropPress()) : (this.beS = !1; this.Gce.OnDropRelease()))
    }
    s9r(t)
    {}
    e9r(t, i)
    {
        this.Entity.GetComponent(46).BeginSkillAsync(t,
        {
            Reason: "CharacterInputComponent.ExecuteSkill." + i
        })
    }
    N8r()
    {
        return UE.GameplayStatics.GetTimeSeconds(GlobalData_1.GlobalData.World)
    }
    SetActive(t)
    {
        t ? this.Rne && (super.Enable(this.Rne, "[CharacterInputComponent.SetActive] this.DisableHandle=true"); this.Rne = void 0) : this.Rne || (this.Rne = super.Disable("[CharacterInputComponent.SetActive] this.DisableHandle=false"));
        this.M7g?.Reset()
    }
    x8r(t, i; e = 0)
    {
        if (this.Hte)
        {
            var s = InputController_1.InputController.GetInputLayers(this.Entity.Id);
            if (s)
            {
                CharacterInputComponent_1.w0l.Start();
                for (const h of s)
                    if (h.DispatchPressEventEx(t, i, e))
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 68, "[CharacterInputComponent.DispatchPressEvent]输入事件不再传递", ["entityId";
this.Entity.Id], ["layer";
h.GetLayerType()], ["action", t]);
                        break
                    } CharacterInputComponent_1.w0l.Stop()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 68, "[CharacterInputComponent.DispatchPressEvent]输入层级为空", ["entityId";
this.Entity.Id])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
    }
    B8r(t, i; e = 0)
    {
        if (this.Hte)
        {
            var s = InputController_1.InputController.GetInputLayers(this.Entity.Id);
            if (s)
            {
                CharacterInputComponent_1.B0l.Start();
                for (const h of s)
                    if (h.DispatchReleaseEventEx(t, i, e))
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 68, "[CharacterInputComponent.DispatchReleaseEvent]输入事件不再传递", ["entityId";
this.Entity.Id], ["layer";
h.GetLayerType()], ["action", t]);
                        break
                    } CharacterInputComponent_1.B0l.Stop()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 68, "[CharacterInputComponent.DispatchReleaseEvent]输入层级为空", ["entityId";
this.Entity.Id])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
    }
    w8r(i, e; s = 0)
    {
        if (this.Hte)
        {
            var t = InputController_1.InputController.GetInputLayers(this.Entity.Id);
            if (t)
            {
                CharacterInputComponent_1.b0l.Start();
                var h;
                t = InputLayerQueryHelper_1.InputLayerQueryHelper.FindLayerResult(t; t => t.HandlePressEx(i, e, s); t => !!t && 0 !== t.CommandType);
                if (t) return h = t.Result, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 29, "[CharacterInputComponent.HandlePress]输入层级处理指令", ["layerType", t.Layer.GetLayerType()], ["action", i], ["commandType", h.CommandType], ["commandValue", h.IntValue]), CharacterInputComponent_1.b0l.Stop(), h;
                CharacterInputComponent_1.b0l.Stop()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 29, "[CharacterInputComponent.HandlePress]输入层级为空", ["entityId";
this.Entity.Id])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
    }
    b8r(i, e; s = 0)
    {
        if (this.Hte)
        {
            var t = InputController_1.InputController.GetInputLayers(this.Entity.Id);
            if (t)
            {
                CharacterInputComponent_1.q0l.Start();
                var h;
                t = InputLayerQueryHelper_1.InputLayerQueryHelper.FindLayerResult(t; t => t.HandleReleaseEx(i, e, s); t => !!t && 0 !== t.CommandType);
                if (t) return h = t.Result, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 29, "[CharacterInputComponent.HandleRelease]输入层级处理指令", ["layerType", t.Layer.GetLayerType()], ["action", i], ["commandType", h.CommandType], ["commandValue", h.IntValue]), CharacterInputComponent_1.q0l.Stop(), h;
                CharacterInputComponent_1.q0l.Stop()
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 29, "[CharacterInputComponent.HandleRelease]输入层级为空", ["entityId";
this.Entity.Id])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
    }
    G8r(i, e; s = 0)
    {
        if (this.Hte)
        {
            var t;
            h = InputController_1.InputController.GetInputLayers(this.Entity.Id);
            if (h) return (h = InputLayerQueryHelper_1.InputLayerQueryHelper.FindLayerResult(h; t => t.HandleHoldEx(i, e, s); t => !!t && 0 !== t.CommandType)) ? (t = h.Result, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 29, "[CharacterInputComponent.HandleHold]输入层级处理指令", ["layerType", h.Layer.GetLayerType()], ["action", i], ["commandType", t.CommandType], ["commandValue", t.IntValue]), t) : void 0;
            Log_1.Log.CheckError() && Log_1.Log.Error("Input", 29, "[CharacterInputComponent.HandleHold]输入层级为空", ["entityId";
this.Entity.Id])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
    }
    O8r(t, i)
    {
        var e = InputLayerQueryHelper_1.InputLayerQueryHelper.GetCacheConfig(this.Entity.Id, t);
        if (e)
        {
            switch (i)
            {
                case 1:
                    return e.按下;
                case 3:
                    return e.长按;
                case 2:
                    return e.抬起
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("Character", 14, "错误的输入状态 ", ["state", i])
        }
        return ZERO_TIME
    }
    GetHoldConfig(t)
    {
        t = InputLayerQueryHelper_1.InputLayerQueryHelper.GetHoldConfig(this.Entity.Id, t);
        return t ? [t.连续触发, t.触发时间] : [!1, NULL_CONFIG_TIME]
    }
    TurnOnAutomaticFlightMode(t)
    {
        this.Hte?.Actor.GetName().includes("Youyidie") ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "TurnOnAutomaticFlightMode", ["Actor";
this.Hte?.Actor.GetName()]) : Log_1.Log.CheckError() && Log_1.Log.Error("Test", 6, "Error TurnOnAutomaticFlightMode", ["Actor";
this.Hte?.Actor.GetName()]);
        this.Y6r = !0;
        this.J6r = new AutomaticFlightData(t);
        this.Gce?.Valid && (this.J6r.LastFlySpeed = this.J6r.NormalFlySpeed; this.J6r.TargetFlySpeed = this.J6r.NormalFlySpeed; this.Gce.SetMaxSpeed(this.J6r.NormalFlySpeed))
    }
    TurnOffAutomaticFlightMode()
    {
        this.Y6r = !1;
        this.J6r = void 0;
        this.Gce?.Valid && this.mBe.ResetCharState()
    }
    IsInAutomaticFlightMode()
    {
        return this.Y6r
    }
    TurnOnCameraDrivenAutoFlightMode(t)
    {
        t && (this.Ukl = !0; this.Rkl = !1; this.Akl || (this.Akl = new CameraDrivenAutoFlightData); this.Akl.AutoFlightEnableTime = t.自动驾驶开始时间; this.Akl.AutoFlightStartAngleTolerance = t.自动驾驶启动输入; this.Akl.AutoFlightFinishAngleTolerance = t.自动驾驶完成角度; this.Akl.AutoFlightInputAngleMin = t.自动驾驶归正角度Min; this.Akl.AutoFlightInputAngleMax = t.自动驾驶归正角度Max; this.Akl.AutoFlightInputMin = t.自动驾驶归正角度模拟输入Min; this.Akl.AutoFlightInputMax = t.自动驾驶归正角度模拟输入Max)
    }
    TurnOffCameraDrivenAutoFlightMode()
    {
        this.Ukl = !1;
        this.Rkl = !1
    }
    IsInCameraDrivenAutoFlightMode()
    {
        return this.Ukl && this.Dkl
    }
    bhh()
    {
        var t;
        this.Bhh && this.qhh();
        this.Bhh = InputController_1.InputController.CreateInputLayer(1);
        this.Bhh && (t = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)) && (this.Bhh.Init(t), InputController_1.InputController.AddInputLayer(this.Entity.Id; this.Bhh))
    }
    qhh()
    {
        this.Bhh && (InputController_1.InputController.RemoveInputLayer(this.Bhh); this.Bhh.Clear(); this.Bhh = void 0)
    }
    Fjd()
    {
        var t, i;
        e = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity);
        e && (t = ExtraInputLayer_1.ExtraInputLayer.GetBpInputClassPath(e)) && (i = InputController_1.InputController.CreateInputLayer(2)) && (i.Init(e, t); this.Gjd && this.Njd(); this.Gjd = i, InputController_1.InputController.AddInputLayer(this.Entity.Id; this.Gjd))
    }
    Njd()
    {
        this.Gjd && (InputController_1.InputController.RemoveInputLayer(this.Gjd); this.Gjd.Clear(); this.Gjd = void 0)
    }
    GetBpInputComp()
    {
        return InputLayerQueryHelper_1.InputLayerQueryHelper.GetFirstBpInputComp(this.Entity.Id)
    }
    SetBpInputComp(t)
    {
        this.Bhh?.SetBpInputComp(t)
    }
    GetCommandInterval(t)
    {
        t = this.uu1.get(t) ?? 0;
        return Time_1.Time.WorldTimeSeconds - t
    }
    RemoveCommandInterval(t)
    {
        this.uu1.delete(t)
    }
    IsOnlyAllowFightInput()
    {
        return this.awd
    }
    SetOnlyAllowFightInput(t)
    {
        this.awd = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOnlyAllowFightInputStateChanged)
    }
    cJ0()
    {
        var t = ResourceSystem_1.ResourceSystem.Load(FIRST_PERSON_CONFIG_MAP_PATH, UE.BP_FirstPersonConfigMap_C);
        if (t?.IsValid())
        {
            var i = t.TagToConfigMap;
            for (let t = 0; t < i.Num(); t++)
            {
                var e = i.GetKey(t).TagId;
                s = i.Get(i.GetKey(t))?.ToAssetPathName();
                s ? this.uJ0.set(e, s) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 106, "第一人称配置表中触发Tag的软引用为空", ["tagId", e])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 106, "第一人称配置表加载失败, 无法获取TagToDaPathMap")
    }
    Xxp()
    {
        for (var [t, i] of this.uJ0)
        {
            t = this.Lie?.ListenForTagAddOrRemove(t, (t, i) =>
            {
                i ? this.Jxp(t) : this.Zxp()
            });
            t && this._J0.push(t)
        }
    }
    Jxp(t)
    {
        this.Hxp = !0;
        this.eBp(t; t =>
        {
            for (const i of t.FirstPersonTagList) this.Lie?.AddTag(i)
        });
        this.mBe?.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.CameraDirection);
        this.Entity?.GetComponent(51)?.SetLockedRotation(!0)
    }
    Zxp()
    {
        if (this.Hxp = !1; this.rJo?.MarkWalkOrRun(!1, !1, !1); this.mBe?.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection); this.Entity?.GetComponent(51)?.SetLockedRotation(!1); this.Qxp)
            for (const t of this.Qxp.FirstPersonTagList) this.Lie?.RemoveTag(t)
    }
    Yxp()
    {
        this.Zxp();
        this.Wxp = !1;
        this.Kxp = !1;
        this.Qxp = void 0;
        for (const t of this._J0) t.EndTask();
        this._J0.length = 0
    }
    eBp(e, s)
    {
        if (this.Wxp || (this.Wxp = !0; this.rJo?.MarkWalkOrRun(!1, !1, !0)); this.Qxp?.TriggerTagId === e) s(this.Qxp);
        else
        {
            const t = this.dJ0(e);
            t && ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_FirstPersonConfig_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_FirstPersonConfig_C; t =>
                {
                    var i = new CameraFollowInputConfig;
                    t?.IsValid() && i.Init(t, e);
                    this.Qxp = i, s(i)
                })
            })
        }
    }
    dJ0(t)
    {
        if (this.uJ0.has(t)) return this.uJ0.get(t);
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 106, "第一人称配置表中未找到触发Tag对应的子DA", ["triggerTagId", t])
    }
    a_m(t)
    {
        t ? this.Kxp || (this.rJo?.SprintPress(); this.Kxp = !0) : this.Kxp && (this.rJo?.SprintRelease(); this.Kxp = !1)
    }
    zxp()
    {
        var t;
        void 0 !== this.rJo?.PositionState && SPRINT_POSITION_STATES.has(this.rJo.PositionState) ? (this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Sprint && this.a_m(!1); this.mBe.DirectionState !== CharacterUnifiedStateTypes_1.ECharDirectionState.CameraDirection && (this.mBe?.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.CameraDirection); this.Entity?.GetComponent(51)?.SetLockedRotation(!0)); this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && !this.fz.IsNearlyZero() && !this.tRr?.CurrentSkill && this.Qxp?.DashInForwardAngle && (t = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(this.Hte; this.Hte.ActorForwardProxy; this.Hte.InputDirectProxy), Math.abs(t) < (this.Qxp?.ForwardAngle ?? CAMERA_FOLLOW_FORWARD_ANGLE)) ? this.a_m(!0) : this.a_m(!1); this.Qxp && this.Lie?.HasAnyTag(this.Qxp.ForbidRotationTagList) || (this.zC1(this.fz); this.fz.IsNearlyZero()) || (MathUtils_1.MathUtils.LookRotationForwardFirst(this.fz; this.Hte.ActorUpProxy; this.cie); this.Hte.SetActorRotation(this.cie.ToUeRotator(), "CameraFollowInput.CameraDirection", !1); this.Hte.SetInputFacing(this.Hte.ActorForwardProxy))) : this.a_m(!1)
    }
    SetUseActorRelativeMoveInput(t)
    {
        this.ydy = t
    }
    GetUseActorRelativeMoveInput()
    {
        return this.ydy
    }
    SetInvertMoveForward(t)
    {
        this.Sdy = t
    }
    SetInvertMoveRight(t)
    {
        this.Mdy = t
    }
    Edy()
    {
        return this.ydy
    }
    set nlc(t)
    {
        this.olc = t
    }
    get nlc()
    {
        var t, i;
        return this.olc || (t = this.Entity.GetComponent(229); i = this.Entity.GetComponent(234); this.olc = new InputContinuously(t, i); this.olc.InitConfig());
        this.olc
    }
    _Cc(t, i)
    {
        if (ModelManager_1.ModelManager.BattleUiModel.FormationData.AutoMovingSettingEnable)
        {
            var e = this.nlc.GetAutoMovingState();
            s = this.nlc.IsStartEnter();
            t = t.IsNearlyZero();
            if (!e || s || t)
            {
                if (e)
                {
                    if (this.y2c(i)) return;
                    if (this.rJo?.PositionState !== CharacterUnifiedStateTypes_1.ECharPositionState.Ground) return void this.InterruptAutoMoving("处于其他移动状态")
                }
                t && (e ? s && this.nlc.ClearStartEnter() : this.nlc.ClearTimeAccumulation()), e || (t || this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.Sprint ? this.nlc.ClearTimeAccumulation() : this.nlc.AddTimeAccumulation(i); this.nlc.CheckTimeDuration() && this.nlc.SetAutoMovingState(!0, !0))
            }
            else this.InterruptAutoMoving("玩家输入")
        }
    }
    y2c(t)
    {
        var i = FormationAttributeController_1.FormationAttributeController.GetValue(1) < LOW_STRENGTH_EXIT_VALUE;
        if (i && FormationDataController_1.FormationDataController.GlobalIsInFight) return this.InterruptAutoMoving("进战下体力值太低自动结束"), !0;
        let e = !1;
        return this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air ? (e = !0; this.nlc.InAirTime += t; this.nlc.InAirTime > this.nlc.AutoGlideTime && (this.InterruptAutoMoving("空中太久"); this.Gce?.TrySetGlide())) : this.nlc.InAirTime = 0;
        this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Water || this.rJo?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb ? (e = !0; this.nlc.InDelayExitTime += t; this.nlc.InDelayExitTime > this.nlc.DelayExitTime ? this.InterruptAutoMoving("处于攀爬/游泳状态太久") : !i || this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.FastClimb && this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.NormalClimb && this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.NormalSwim && this.rJo?.MoveState !== CharacterUnifiedStateTypes_1.ECharMoveState.FastSwim || this.InterruptAutoMoving("体力值太低自动结束")) : this.nlc.InDelayExitTime = 0, e
    }
    InterruptAutoMoving(t; i = !0)
    {
        return !this.Entity || (this.nlc.GetAutoMovingState() ? (this.nlc.ResetAutoMovingState(t), !0) : (i && (this.nlc.ClearTimeAccumulation(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 43, "未处于自动持续奔跑状态，但是触发打断条件，清空计时", ["Entity";
this.Lie?.Entity.Id], ["context", t]), !1))
    }
    SetAutoMovingConfig(t)
    {
        this.nlc.DeepCopy(t)
    }
    GetAutoMovingConfig()
    {
        return this.nlc
    }
    zC1(t)
    {
        var i = Global_1.Global.CharacterCameraManager.GetCameraRotation().VectorDouble();
        i = (this.cz.DeepCopy(i); this.Gce.GravityDirect);
        Vector_1.Vector.VectorPlaneProject(this.cz, i, t)
    }
    uYp(t)
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.CameraRotation.Vector(this.cz);
        var i = this.Gce.GravityDirect;
        Vector_1.Vector.VectorPlaneProject(this.cz, i, t)
    }
    JC1(t, i)
    {
        if (!this.CheckAutoSprintTagImmediately())
        {
            if (this.HT1 || (this.HT1 = CommonParamById_1.configCommonParamById.GetIntConfig("AutoSprintTimerCondition")); this.jT1 += i, !t && this.jT1 < this.HT1) return;
            this.jT1 = 0
        }
        this.Entity.GetComponent(107)?.EnableRoleGaitState(3) && (this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Run || t && this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Walk) && (this.rJo.SprintPress(), RoleAudioController_1.RoleAudioController.OnPlayAccelerateAudio(this.Entity, CharacterUnifiedStateTypes_1.ECharMoveState.Sprint, CharacterUnifiedStateTypes_1.ECharPositionState.Ground))
    }
    EnableOverShoulderMode(t)
    {
        t && !this.apC ? (this.apC = !0; this.hpC = t; this.bsp(!!this.Lie?.HasTag(388142570), !0); this.UAp()) : !t && this.apC && (this.apC = !1; this.hpC = void 0; this.bsp(!1, !0); this.AAp?.EndTask(); this.AAp = void 0)
    }
    UAp()
    {
        this.AAp = this.Lie?.ListenForTagAddOrRemove(792724096, (t, i) =>
        {
            i ? this.bsp(!0) : this.bsp(!1)
        })
    }
    TrySwitchOverShoulderSprintMode()
    {
        this.apC && (this.Isp || this.wsp()) && this.bsp(!this.Isp)
    }
    wsp()
    {
        var t;
        return !!this.hpC && this.mBe?.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && !this.tRr?.CurrentSkill && !((t = this.GetMoveDirectionCache()).IsNearlyZero() || Math.abs(t.HeadingAngle() * MathUtils_1.MathUtils.RadToDeg) > this.hpC.SprintExitDegAbs)
    }
    bsp(t; i = !1)
    {
        !i && this.Isp === t || ((this.Isp = t) ? this.mBe?.SprintPress() : this.mBe?.SprintRelease())
    }
    qMC(t)
    {
        var i, e, s;
        this.hpC && (this.mBe?.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.CameraDirection); this.Entity?.GetComponent(51)?.SetLockedRotation(!0); this.uYp(this.fz); i = this.Hte.MoveComp.GravityUp, (!this.fz.Normalize() || Math.abs(this.fz.DotProduct(i)) > 1 - MathUtils_1.MathUtils.KindaSmallNumber) && this.fz.DeepCopy(this.lpC); this.fz.IsNearlyZero() || this.fz.Equals(this.Hte.ActorForwardProxy) || (this.lpC.DeepCopy(this.fz), MathUtils_1.MathUtils.LookRotationForwardFirst(this.fz, i; this.cie); this.Hte.ActorQuatProxy.Inverse(this.e7o); this.e7o.Multiply(this.cie.Quaternion(); this.k6r); i = Math.abs(MathUtils_1.MathUtils.WrapAngle(2 * Math.acos(this.k6r.W) * MathUtils_1.MathUtils.RadToDeg)); s = (e = this.hpC).GetLerpDegAlpha(MathUtils_1.MathUtils.Clamp(i / e.LerpBeginDeg, 0, 1)); e = MathUtils_1.MathUtils.Lerp(e.MinTurnSpeed, e.MaxTurnSpeed, s) * t * MathUtils_1.MathUtils.MillisecondToSecond; s = MathUtils_1.MathUtils.Clamp(e / i, 0, 1), Quat_1.Quat.Slerp(this.Hte.ActorQuatProxy; this.cie.Quaternion(), s; this.e7o); this.e7o.Rotator(this.cie); this.cie.Vector(this.fz); this.Hte.SetInputFacing(this.fz, !0); this.Hte.SetActorRotation(this.cie.ToUeRotator(), "SetInputFacingFromCameraDirection", !1)))
    }
    kMC(i)
    {
        let e = Vector_1.Vector.ZeroVectorProxy;
        if (this.Lie?.Valid && this.mBe?.Valid)
        {
            var t = this.Lie.HasTag(1336868783);
            s = this.Lie.HasTag(1996624497);
            if ((e = this.GetWorldMoveDirectionCache()).IsNearlyZero() && t && (e = this.Hte.InputDirectProxy).IsNearlyZero() && (e = this.Hte.ActorForwardProxy), s) this.S_E(e, !0);
            this.K8r() ? this.Hte.SetInputFacing(this.Hte.ActorForwardProxy) : this.qMC(i);
            else
            {
                let t = !1;
                switch (this.rJo?.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Stand && (e.IsNearlyZero() ? (this.bzg = FACING_SHOULDER_STAND_INPUT_DELAY; t = !0) : 0 < this.bzg && (this.bzg -= i; t = !0)), t || this.S_E(e, !this.t6c; this.t6c ? 1 : 0); this.mBe.PositionState)
                {
                    case CharacterUnifiedStateTypes_1.ECharPositionState.Ground:
                        this.OMC(i);
                        break;
                    case CharacterUnifiedStateTypes_1.ECharPositionState.Water:
                    case CharacterUnifiedStateTypes_1.ECharPositionState.Floating:
                        this.qMC(i);
                        break;
                    case CharacterUnifiedStateTypes_1.ECharPositionState.Air:
                        this.mBe.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.WalkOnAir && this.OMC(i)
                }
            }
        }
        else e = this.GetWorldMoveDirectionCache();
        this.S_E(e, !0);
        this.qMC(i)
    }
    OMC(t)
    {
        this.Lie?.HasTag(388142570) ? (this.wsp() || this.bsp(!1); this.mBe?.SetDirectionState(CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection); this.Entity?.GetComponent(51)?.SetLockedRotation(!1); this.Q8r()) : (this.bsp(!1); this.qMC(t))
    }
    get QuadrupedControl()
    {
        return this.TmE
    }
    EnableQuadrupedControl(t)
    {
        var i;
        return !(!(this.Hte?.Valid && this.Gce?.Valid && this.mBe?.Valid) || !(i = this.Entity.GetComponent(196))?.Valid || (QuadrupedControlLogic_1.QuadrupedControlLogic.IsValidConfig(t) ? (this.TmE ? this.TmE.Configure(t) : this.TmE = new QuadrupedControlLogic_1.QuadrupedControlLogic(this.Hte; this.Gce; this.mBe, t); this.Active && i.SetQuadrupedControl(this.TmE), 0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Input", 43, "[QuadrupedControl] 四足操控参数无效", ["Entity";
this.Entity.Id]), 1)))
    }
    DisableQuadrupedControl()
    {
        this.TmE && (this.TmE.ResetRuntimeState(); this.TmE = void 0; this.Entity.GetComponent(196)?.SetQuadrupedControl(void 0))
    }
    RmE(t, i)
    {
        var e = this.TryGetManualWorldMoveDirection(this.p_E);
        this.TmE.CaptureInput(e ? this.p_E : t, i)
    }
};
CharacterInputComponent.x0l = Stats_1.Stat.Create("CharacterInputComponent.GetCommand");
CharacterInputComponent.P0l = Stats_1.Stat.Create("CharacterInputComponent.ExecuteCommand");
CharacterInputComponent.w0l = Stats_1.Stat.Create("CharacterInputComponent.DispatchPressEvent");
CharacterInputComponent.B0l = Stats_1.Stat.Create("CharacterInputComponent.DispatchReleaseEvent");
CharacterInputComponent.b0l = Stats_1.Stat.Create("CharacterInputComponent.HandlePress");
CharacterInputComponent.q0l = Stats_1.Stat.Create("CharacterInputComponent.HandleRelease");
CharacterInputComponent.T8r = new Map;
CharacterInputComponent = CharacterInputComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(71)], CharacterInputComponent);
exports.CharacterInputComponent = CharacterInputComponent;
//# sourceMappingURL=CharacterInputComponent.js.map
