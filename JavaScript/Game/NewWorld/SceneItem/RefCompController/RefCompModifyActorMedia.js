"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RefCompModifyActorMedia = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
RefCompControllerBase_1 = require("./RefCompControllerBase");
class RefCompModifyActorMedia extends RefCompControllerBase_1.RefCompControllerBase
{

    constructor()
    {

        super(...arguments);
        this.Type = 3
    }
    HandleActorMedia(e)
    {

        "ChangeMediaPlayDA" === e.Config.Type && this.eig(e.Config)
    }
    eig(s)
    {

        const a = s.MediaPlayDa;
        if (a && "None" !== a) ResourceSystem_1.ResourceSystem.LoadAsync(a, UE.PDA_MediaPlayDataAsset_C; e =>
        {

            if (e?.IsValid())
                for (const r of s.ActorRefs)
                {

                    var o = this.GetActorByActorRef(r, "[ChangeMediaDA]");
                    if (o?.IsValid())
                    {

                        if (o.IsA(UE.MediaPlayForModel_Extra_C.StaticClass()))
                        {

                            const t = o;
                            t.Stop(), TimerSystem_1.TimerSystem.Next(() =>
                            {

                                t.MediaPlayDataAsset = e, t.ReInit(), t.PlaySound(), t.OpenSource()
                            })
                        }
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58, "[ChangeMediaDA]actor不存在", ["path", r.PathName])
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58, "加载DA失败", ["path", a])
        });
        else
            for (const o of s.ActorRefs)
            {

                var e = this.GetActorByActorRef(o, "[ChangeMediaDA]");
                e?.IsValid() ? e.IsA(UE.MediaPlayForModel_Extra_C.StaticClass()) && ((e = e).MediaPlayDataAsset = void 0, e.CloseSource(), e.CloseSound(), e.ReInit()) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 58, "[ChangeMediaDA]actor不存在", ["path", o.PathName])
            }
    }
}
exports.RefCompModifyActorMedia = RefCompModifyActorMedia;
//# sourceMappingURL=RefCompModifyActorMedia.js.map
