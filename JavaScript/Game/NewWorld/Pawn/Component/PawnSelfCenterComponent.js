"use strict";
var __decorate = this && this.__decorate || function (e, t, n, i) {
    var o, r = arguments.length,
        s = r < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);
    else
        for (var h = e.length - 1; 0 <= h; h--)(o = e[h]) && (s = (r < 3 ? o(s) : 3 < r ? o(t, n, s) : o(t, n)) ||
            s);
    return 3 < r && s && Object.defineProperty(t, n, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PawnSelfCenterComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager");
let PawnSelfCenterComponent = class PawnSelfCenterComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.CreatureDataComp = void 0, this.TimeScaleComp = void 0, this
            .SeparatelyHandleSelfCenteredMode = !1, this.FinalTimeDilationInSelfCenteredMode = 1, this
            .ExtraTimeDilationInSelfCenteredModeInternal = 1, this.ForeverTimeScaleIdInSelfCenteredMode = 0,
            this.MEu = (e, t) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Pawn", 39, "OnSwitchSelfCenterTimeDilation", [
                        "EntityId", this.Entity.Id
                    ], ["SelfCenterMode", e], ["TimeDilation", t]), this.TimeScaleComp?.SetTimeScaleTicking(!0,
                        "[PawnSelfCenterComponent] OnSwitchSelfCenteredMode, 开启TimeScaleComponent的Tick"), this
                    .SeparatelyHandleSelfCenteredMode && (0 < this.ForeverTimeScaleIdInSelfCenteredMode && (this
                            .TimeScaleComp?.RemoveForeverTimeScale(this.ForeverTimeScaleIdInSelfCenteredMode),
                            this.ForeverTimeScaleIdInSelfCenteredMode = 0), ModelManager_1.ModelManager
                        .CharacterModel.EnabledSelfCentered ? (this
                            .ExtraTimeDilationInSelfCenteredModeInternal = this
                            .FinalTimeDilationInSelfCenteredMode / t, this
                            .ForeverTimeScaleIdInSelfCenteredMode = this.TimeScaleComp?.SetForeverTimeScale(15,
                                this.ExtraTimeDilationInSelfCenteredModeInternal) ?? 0) : this
                        .ExtraTimeDilationInSelfCenteredModeInternal = 1)
            }
    }
    get ExtraTimeDilationInSelfCenteredMode() {
        return this.SeparatelyHandleSelfCenteredMode ? this.ExtraTimeDilationInSelfCenteredModeInternal : 1
    }
    OnInitData() {
        this.CreatureDataComp = this.Entity.GetComponent(0);
        var e = this.CreatureDataComp.GetPbEntityInitData()
            ?.ComponentsData;
        return !!e && (e = (0, IComponent_1.getComponent)(e, "BaseInfoComponent"), this
            .SeparatelyHandleSelfCenteredMode = !!e?.TimeScaleConfig?.IgnoreGlobalTimeScale, !0)
    }
    OnStart() {
        this.TimeScaleComp = this.Entity.GetComponent(136), EventSystem_1.EventSystem.Has(EventDefine_1
            .EEventName.OnSwitchSelfCenteredMode, this.MEu) || EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OnSwitchSelfCenteredMode, this.MEu);
        var e = ModelManager_1.ModelManager.CharacterModel;
        return e?.EnabledSelfCentered && this.MEu(e.SelfCenteredMode, e.SelfCenteredTimeDilation), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.MEu) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.MEu), !0
    }
};
PawnSelfCenterComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(321)], PawnSelfCenterComponent),
    exports.PawnSelfCenterComponent = PawnSelfCenterComponent;
//# sourceMappingURL=PawnSelfCenterComponent.js.map
