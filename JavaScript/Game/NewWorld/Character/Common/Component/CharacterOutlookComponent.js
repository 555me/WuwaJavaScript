"use strict";
var __decorate = this && this.__decorate || function(e, t, o, n) {
    var r, i = arguments.length,
        a = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, o, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (a = (i < 3 ? r(a) : 3 < i ? r(t, o, a) : r(t, o)) || a);
    return 3 < i && a && Object.defineProperty(t, o, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterOutlookComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    OrnamentById_1 = require("../../../../../Core/Define/ConfigQuery/OrnamentById"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BaseOutlookComponent_1 = require("../../../Common/Component/BaseOutlookComponent");
let CharacterOutlookComponent = class CharacterOutlookComponent extends BaseOutlookComponent_1.BaseOutlookComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.CharRenderComp = void 0, this.iHC = () => {
            var e;
            this.ActorComp && (e = this.ActorComp.CreatureData.GetSkinId(), this.EquipDecoration(ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllWearingOrnaments(e)))
        }, this.AddRenderMesh = e => {
            var t = this.Entity.GetComponent(3);
            t && e.MeshComp && t.Actor.CharRenderingComponent.AddComponent(e.MeshComp.GetName(), e.MeshComp)
        }
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(3), this.ActorComp && (this.SkelMeshComp = this.ActorComp.Actor.Mesh, this.CharRenderComp = this.ActorComp.Actor.CharRenderingComponent, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Test", 42, "[Decoration][Role] CharacterOutlookComponent.OnStart"), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOrnamentChange, this.iHC), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentChange, this.iHC), super.OnEnd()
    }
    OnActivate() {
        super.OnActivate(), this.iHC()
    }
    Equip(e) {
        if (!e?.vbC || !this.ActorComp) return !1;
        var t = this.ActorComp.CreatureData.GetSkinId(),
            o = [];
        for (const n of e.vbC.CbC) n.eI_ === t && o.push(...n.pbC);
        return this.EquipDecoration(o), !0
    }
    GetDecorationModelId(e) {
        e = OrnamentById_1.configOrnamentById.GetConfig(e);
        if (e?.ModelId) return this.rHC() && 1 < e.ModelId.length ? e.ModelId[1] : 0 < e.ModelId.length ? e.ModelId[0] : void 0
    }
    rHC() {
        var e;
        return !!this.ActorComp && (e = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(this.ActorComp.CreatureData.GetPbDataId()), ModelManager_1.ModelManager.RoleModel.IsMainRole(e)) && 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender()
    }
};
CharacterOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(341)], CharacterOutlookComponent), exports.CharacterOutlookComponent = CharacterOutlookComponent;
//# sourceMappingURL=CharacterOutlookComponent.js.map