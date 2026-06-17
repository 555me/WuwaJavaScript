"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackSceneItemOnScreenTargetSelector = void 0;
const QuickHackBaseOnScreenTargetSelector_1 = require("./QuickHackBaseOnScreenTargetSelector");
class QuickHackSceneItemOnScreenTargetSelector extends QuickHackBaseOnScreenTargetSelector_1.QuickHackBaseOnScreenTargetSelector
{

    OnInit()
    {

        this.EntityTypeQuery = 15;
        this.TargetHackType = 1
    }
    CheckEntityValid(e)
    {

        return !!e.IsInit && !((e = e.Entity).GetComponent(0).GetRemoveState() || !e.Active || !e.GetComponent(366) || !e.GetComponent(217))
    }
    CheckEntityRendered(e)
    {

        e = e.Entity.GetComponent(217), e.TryRefreshShowActor();
        e = e.CurLevelPrefabShowActor;
        return void 0 !== e && e.IsValid() && e.WasRecentlyRenderedOnScreen()
    }
    GetEntityLocation(e)
    {

        var e = e.Entity.GetComponent(217);
        t = e.GetReferenceActor("Center");
        return t?.IsValid() ? t.D_K2_GetActorLocation() : e.ActorLocation
    }
}
exports.QuickHackSceneItemOnScreenTargetSelector = QuickHackSceneItemOnScreenTargetSelector;
//# sourceMappingURL=QuickHackSceneItemOnScreenTargetSelector.js.map
