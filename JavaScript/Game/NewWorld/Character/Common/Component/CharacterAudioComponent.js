"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var r, s = arguments.length,
        u = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) u = Reflect.decorate(t, e, i, o);
    else
        for (var l = t.length - 1; 0 <= l; l--)(r = t[l]) && (u = (s < 3 ? r(u) : 3 < s ? r(e, i, u) : r(e, i)) ||
            u);
    return 3 < s && u && Object.defineProperty(e, i, u), u
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterAudioComponent = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    GameAudioController_1 = require("../../../../Module/Audio/GameAudioController"),
    BulletStaticFunction_1 = require("../../../Bullet/BulletStaticMethod/BulletStaticFunction"),
    BaseAudioComponent_1 = require("./BaseAudioComponent");
let CharacterAudioComponent = class CharacterAudioComponent extends BaseAudioComponent_1.BaseAudioComponent {
    constructor() {
        super(...arguments), this.SummonerId = 0, this.ActorComp = void 0, this.CurrentPriority = 0, this.xng =
            void 0, this.Bng = 0, this.kng = (t, e) => {
                e && (e = this.GetAkComponent(), 3 === this.Bng || 2 === this.Bng ? AudioSystem_1.AudioSystem
                    .PostEvent("play_role_ui_execute_state_full_boss") : 1 === this.Bng ? AudioSystem_1
                    .AudioSystem.PostEvent("play_role_ui_execute_state_full_elite", e) :
                    BulletStaticFunction_1.HitStaticFunction.PlayHitAudioByActor(this.ActorComp?.Owner,
                        "play_role_ui_execute_state_full_ordinary", this.CurrentPriority))
            }
    }
    OnInit() {
        return super.OnInit(), this.ActorComp = this.Entity.CheckGetComponent(3), !0
    }
    OnEnd() {
        return super.OnEnd(), 0 !== this.SummonerId && GameAudioController_1.GameAudioController
            .RemoveRolePrioritySummon(this.SummonerId, this.Entity.Id), this.qng(), !0
    }
    OnStart() {
        return super.OnStart(), !(!this.ActorComp?.Valid || !this.ActorComp.Owner || (this.Rvl(), this.Ong(),
            0))
    }
    OnAkComponentCreated() {
        super.OnAkComponentCreated(), this.Rvl()
    }
    Rvl() {
        if (this.ActorComp?.Owner) {
            let t = Global_1.Global.BaseCharacter?.EntityId ?? 0;
            var e = UE.GameplayStatics.GetPlayerCharacter(GlobalData_1.GlobalData.World, 0),
                e = (e && (t = e.EntityId), this.ActorComp.IsMyRoleAndCtrlByMe());
            e ? this.Entity.Id === t ? (this.CurrentPriority = 0, GameAudioController_1.GameAudioController
                    .SetRolePriority(0, this.ActorComp.Owner)) : (this.CurrentPriority = 1,
                    GameAudioController_1.GameAudioController.SetRolePriority(1, this.ActorComp.Owner)) : this
                .ActorComp.IsMySummonsAndCtrlByMe() ? (this.SummonerId = this.ActorComp.GetSummonerId(), this
                    .SummonerId === t ? (this.CurrentPriority = 0, GameAudioController_1.GameAudioController
                        .SetRolePriority(0, this.ActorComp.Owner)) : (this.CurrentPriority = 1,
                        GameAudioController_1.GameAudioController.SetRolePriority(1, this.ActorComp.Owner)),
                    GameAudioController_1.GameAudioController.AddRolePrioritySummon(this.SummonerId, this.Entity
                        .Id, this.ActorComp.Owner)) : (this.CurrentPriority = 2, GameAudioController_1
                    .GameAudioController.SetRolePriority(2, this.ActorComp.Owner))
        }
    }
    Ong() {
        var t = this.Entity.GetComponent(0);
        t?.IsMonster() && (this.Bng = t?.GetMonsterMatchType() ?? 0, t = this.Entity.GetComponent(221), this
            .xng = t?.ListenForTagAddOrRemove(1100879485, this.kng))
    }
    qng() {
        this.xng && (this.xng.EndTask(), this.xng = void 0)
    }
};
CharacterAudioComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(56)], CharacterAudioComponent), exports
    .CharacterAudioComponent = CharacterAudioComponent;
//# sourceMappingURL=CharacterAudioComponent.js.map
