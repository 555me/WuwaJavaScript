"use strict";
var __decorate = this && this.__decorate || function (e, t, o, r) {
    var n, i = arguments.length,
        a = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, o, r);
    else
        for (var s = e.length - 1; 0 <= s; s--)(n = e[s]) && (a = (i < 3 ? n(a) : 3 < i ? n(t, o, a) : n(t, o)) ||
            a);
    return 3 < i && a && Object.defineProperty(t, o, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterOutlookComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    OrnamentById_1 = require("../../../../../Core/Define/ConfigQuery/OrnamentById"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleUtils_1 = require("../../../../Module/RoleUi/RoleUtils"),
    BaseOutlookComponent_1 = require("../../../Common/Component/BaseOutlookComponent");
let CharacterOutlookComponent = class CharacterOutlookComponent extends BaseOutlookComponent_1.BaseOutlookComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.CharRenderComp = void 0, this.AddRenderMesh = e => {
            var t = this.Entity.GetComponent(3);
            t && e.MeshComp && t.Actor.CharRenderingComponent.AddComponent(e.MeshComp.GetName(), e.MeshComp)
        }
    }
    OnStart() {
        return this.ActorComp = this.Entity.GetComponent(3), this.ActorComp && (this.SkelMeshComp = this
            .ActorComp.Actor.Mesh, this.CharRenderComp = this.ActorComp.Actor.CharRenderingComponent, Log_1
            .Log.CheckDebug()) && Log_1.Log.Debug("Test", 42,
            "[Decoration][Role] CharacterOutlookComponent.OnStart"), !0
    }
    OnActivate() {
        super.OnActivate(), this.RefreshOrnaments()
    }
    RefreshOrnaments() {
        var e, t;
        this.ActorComp && (e = this.ActorComp.CreatureData.GetSkinId(), t = this.ActorComp.CreatureData
            .GetOrnamentIds(), t = RoleUtils_1.RoleUtils.MergeDefaultOrnaments(t, e), this.EquipDecoration(
                t))
    }
    OnEntityDressOrnamentChangeNotify(e) {
        var t;
        this.ActorComp && (e = e._DC?.uDC ?? [], this.ActorComp.CreatureData.SetOrnamentIds(e), t = this
            .ActorComp.CreatureData.GetSkinId(), e = RoleUtils_1.RoleUtils.MergeDefaultOrnaments(e, t), this
            .EquipDecoration(e))
    }
    GetDecorationModelId(e) {
        e = OrnamentById_1.configOrnamentById.GetConfig(e);
        if (e?.ModelId) return this.JQC() && 1 < e.ModelId.length ? e.ModelId[1] : 0 < e.ModelId.length ? e
            .ModelId[0] : void 0
    }
    JQC() {
        var e;
        return !!this.ActorComp && (e = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(this.ActorComp
                .CreatureData.GetPbDataId()), ModelManager_1.ModelManager.RoleModel.IsMainRole(e)) && 0 ===
            ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender()
    }
};
CharacterOutlookComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(348)], CharacterOutlookComponent),
    exports.CharacterOutlookComponent = CharacterOutlookComponent;
//# sourceMappingURL=CharacterOutlookComponent.js.map
