"use strict";
var __decorate = this && this.__decorate || function (e, t, r, n)
{

    var i;
    o = arguments.length;
    s = o < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, r) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(i = e[a]) && (s = (o < 3 ? i(s) : 3 < o ? i(t, r, s) : i(t, r)) || s);
    return 3 < o && s && Object.defineProperty(t, r, s), s
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CharacterLinkedAnimInstComponent = void 0;
const ue_1 = require("ue");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
CharacterNameDefines_1 = require("../../Common/CharacterNameDefines");
let CharacterLinkedAnimInstComponent = class CharacterLinkedAnimInstComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.ActorComp = void 0;
        this.AnimComp = void 0;
        this.CurrentActivate = 0
    }
    static get Dependencies()
    {

        return [3, 220, 190]
    }
    OnStart()
    {

        return this.ActorComp = this.Entity.GetComponent(3);
        this.AnimComp = this.Entity.GetComponent(190), !0
    }
    SyncLinkGameplayAnimBlueprint(e)
    {

        if (this.CurrentActivate === e) return !1;
        this.CurrentActivate = e;
        var t;
        e = this.GetGameplayABPAssetPath(e);
        return "" !== e && (e = ResourceSystem_1.ResourceSystem.Load(e, ue_1.Class), (t = this.AnimComp?.Actor?.Mesh) && t.LinkAnimGraphByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY, e), !!t?.IsValid())
    }
    GetGameplayABPAssetPath(e)
    {

        if (0 !== e)
        {

            var t = this.ActorComp.Actor.DtGameplayAbpConfig;
            if (t)
                for (const r of DataTableUtil_1.DataTableUtil.GetDataTableAllRowFromTable(t))
                    if (r.Type === e) return r.AnimInstance?.ToAssetPathName() ?? ""
        }
        return ""
    }
};
CharacterLinkedAnimInstComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(112)], CharacterLinkedAnimInstComponent);
exports.CharacterLinkedAnimInstComponent = CharacterLinkedAnimInstComponent;
//# sourceMappingURL=CharacterLinkedAnimInstComponent.js.map
