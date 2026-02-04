"use strict";
var __decorate = this && this.__decorate || function(t, e, i, o) {
    var s, r = arguments.length,
        u = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) u = Reflect.decorate(t, e, i, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (u = (r < 3 ? s(u) : 3 < r ? s(e, i, u) : s(e, i)) || u);
    return 3 < r && u && Object.defineProperty(e, i, u), u
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterAudioComponent = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Global_1 = require("../../../../Global"),
    GameAudioController_1 = require("../../../../Module/Audio/GameAudioController"),
    BulletStaticFunction_1 = require("../../../Bullet/BulletStaticMethod/BulletStaticFunction"),
    BaseAudioComponent_1 = require("./BaseAudioComponent");
let CharacterAudioComponent = class CharacterAudioComponent extends BaseAudioComponent_1.BaseAudioComponent {
    constructor() {
        super(...arguments), this.SummonerId = 0, this.ActorComp = void 0, this.CurrentPriority = 0, this.Ung = void 0, this.xng = 0, this.Bng = (t, e) => {
            e && (e = this.GetAkComponent(), 3 === this.xng || 2 === this.xng ? AudioSystem_1.AudioSystem.PostEvent("play_role_ui_execute_state_full_boss") : 1 === this.xng ? AudioSystem_1.AudioSystem.PostEvent("play_role_ui_execute_state_full_elite", e) : BulletStaticFunction_1.HitStaticFunction.PlayHitAudioByActor(this.ActorComp?.Owner, "play_role_ui_execute_state_full_ordinary", this.CurrentPriority))
        }
    }
    OnInit() {
        return super.OnInit(), this.ActorComp = this.Entity.CheckGetComponent(3), !0
    }
    OnEnd() {
        return super.OnEnd(), 0 !== this.SummonerId && GameAudioController_1.GameAudioController.RemoveRolePrioritySummon(this.SummonerId, this.Entity.Id), this.kng(), !0
    }
    OnStart() {
        return super.OnStart(), !(!this.ActorComp?.Valid || !this.ActorComp.Owner || (this.Rvl(), this.qng(), 0))
    }
    OnAkComponentCreated() {
        super.OnAkComponentCreated(), this.Rvl()
    }
    Rvl() {
        var t;
        this.ActorComp?.Owner && (t = Global_1.Global.BaseCharacter?.EntityId ?? 0, this.ActorComp.IsMyRoleAndCtrlByMe() ? this.Entity.Id === t ? (this.CurrentPriority = 0, GameAudioController_1.GameAudioController.SetRolePriority(0, this.ActorComp.Owner)) : (this.CurrentPriority = 1, GameAudioController_1.GameAudioController.SetRolePriority(1, this.ActorComp.Owner)) : this.ActorComp.IsMySummonsAndCtrlByMe() ? (this.SummonerId = this.ActorComp.GetSummonerId(), this.SummonerId === t ? (this.CurrentPriority = 0, GameAudioController_1.GameAudioController.SetRolePriority(0, this.ActorComp.Owner)) : (this.CurrentPriority = 1, GameAudioController_1.GameAudioController.SetRolePriority(1, this.ActorComp.Owner)), GameAudioController_1.GameAudioController.AddRolePrioritySummon(this.SummonerId, this.Entity.Id, this.ActorComp.Owner)) : (this.CurrentPriority = 2, GameAudioController_1.GameAudioController.SetRolePriority(2, this.ActorComp.Owner)))
    }
    qng() {
        var t = this.Entity.GetComponent(0);
        t?.IsMonster() && (this.xng = t?.GetMonsterMatchType() ?? 0, t = this.Entity.GetComponent(217), this.Ung = t?.ListenForTagAddOrRemove(1100879485, this.Bng))
    }
    kng() {
        this.Ung && (this.Ung.EndTask(), this.Ung = void 0)
    }
};
CharacterAudioComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(54)], CharacterAudioComponent), exports.CharacterAudioComponent = CharacterAudioComponent;
//# sourceMappingURL=CharacterAudioComponent.js.map