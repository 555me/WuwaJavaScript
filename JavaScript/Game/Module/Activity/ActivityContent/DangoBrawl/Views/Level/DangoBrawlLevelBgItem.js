"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelBgItem = exports.EBgItemComponent = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
LoadAsyncPromise_1 = require("../../../../../UiComponent/LoadAsyncPromise");
var EBgItemComponent;
! function (i)
{
    i[i.SprLevelNum = 0] = "SprLevelNum";
    i[i.RoleSpine = 1] = "RoleSpine"
}(EBgItemComponent = exports.EBgItemComponent || (exports.EBgItemComponent = {}));
class DangoBrawlLevelBgItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.FJS = "";
        this.NJS = "";
        this.VJS = "";
        this.XZS = "";
        this.v$e = !1;
        this.YZS = void 0;
        this.U4C = void 0;
        this.D4C = void 0;
        this.$pt = void 0;
        this.PZS = 0;
        this.bZS = void 0;
        this.DZS = !1;
        this.AZS = "";
        this.zZS = i =>
        {
            i === this.YZS && (this.YZS = void 0) !== (i = this.GetSpine(EBgItemComponent.RoleSpine)) && i.IsValid() && this.XZS && i.SetAnimation(0; this.XZS, !0)
        }
    }
    get SpineAnimPlayDelay()
    {
        return this.PZS
    }
    set SpineAnimPlayDelay(i)
    {
        this.PZS = i < 0 ? 0 : i
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EBgItemComponent.SprLevelNum, UE.UISprite], [EBgItemComponent.RoleSpine, UE.SpineSkeletonAnimationComponent]]
    }
    OnStart()
    {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        this.xZS();
        this.HJS();
        this.kZS();
        this.JZS();
        this.$pt?.Clear();
        this.$pt = void 0
    }
    PlaySequence(i)
    {
        this.$pt?.PlayLevelSequenceByName(i)
    }
    PlayClose()
    {
        this.PlaySequence("Close")
    }
    Refresh(i)
    {
        this.SetSpriteByPath(i.BgNumIcon; this.GetSprite(EBgItemComponent.SprLevelNum), !1);
        this.RefreshSpine(i.FirstSpineAtlasPath, i.FirstSpineSkeletonDataPath, i.FirstSpineAnim, i.FirstSpineLoopAnim)
    }
    RefreshSpine(i, e, t, s)
    {
        var h = new UiAsyncTask_1.UiAsyncTask("DangoBrawlLevelBgItem", async () =>
        {
            await this.$JS(i, e, t, s)
        });
        this.RunAsyncTask(h)
    }
    async $JS(e, t, s, h)
    {
        if (e && t)
        {
            this.VJS = s;
            this.XZS = h;
            let i;
            if (e === this.FJS && t === this.NJS) i = !0;
            else
            {
                if (this.v$e) return;
                this.v$e = !0;
                try
                {
                    i = await this.WJS(e, t)
                }
                finally
                {
                    this.v$e = !1
                }
            }
            i && (this.WZS(this.VJS); this.DZS) && (s = this.AZS; this.xZS(); this.VZS(s))
        }
    }
    PlaySequenceThenSpine(i; e = 0)
    {
        this.SpineAnimPlayDelay = e;
        this.AZS = i;
        this.v$e || !this.FJS ? this.DZS = !0 : (this.xZS(); this.VZS(i))
    }
    VZS(i)
    {
        this.WZS(this.VJS), i && this.PlaySequence(i);
        this.ZZS()
    }
    ZZS()
    {
        this.kZS();
        this.bZS = TimerSystem_1.TimerSystem.Delay(i =>
        {
            this.bZS = void 0;
            this.KZS()
        }, 1e3 * this.PZS)
    }
    kZS()
    {
        this.bZS?.Remove();
        this.bZS = void 0
    }
    xZS()
    {
        this.DZS = !1;
        this.AZS = ""
    }
    async WJS(i, e)
    {
        this.HJS();
        this.U4C = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.SpineAtlasAsset);
        this.D4C = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.SpineSkeletonDataAsset);
        var t = await Promise.all([this.U4C.Promise;
this.D4C.Promise]);
        s = t[0];
        t = t[1];
        h = this.GetSpine(EBgItemComponent.RoleSpine);
        return !(void 0 === s || void 0 === t || void 0 === h || !h.IsValid() || (h.Atlas = s; h.SkeletonData = t; this.FJS = i; this.NJS = e; this.U4C = void 0; this.D4C = void 0))
    }
    HJS()
    {
        this.U4C?.CancelAsyncLoad();
        this.D4C?.CancelAsyncLoad();
        this.U4C = void 0;
        this.D4C = void 0
    }
    WZS(i)
    {
        this.JZS();
        var e = this.GetSpine(EBgItemComponent.RoleSpine);
        void 0 !== e && e.IsValid() && (e.AnimationComplete.Clear(), (i = i || this.XZS) ? ((i = e.SetAnimation(0, i, !1))?.SetTrackTime(0), i?.SetTimeScale(0); this.YZS = i) : e.ClearTracks())
    }
    KZS()
    {
        this.v$e || (void 0 !== this.YZS && this.VJS && this.XZS ? (this.YZS.SetTimeScale(1); this.YZS.AnimationComplete.Clear(); this.YZS.AnimationComplete.Add(this.zZS)) : this.QZS(this.VJS; this.XZS))
    }
    QZS(i, e)
    {
        var t, s;
        this.v$e || void 0 !== (t = this.GetSpine(EBgItemComponent.RoleSpine)) && t.IsValid() && (this.JZS(), t.AnimationComplete.Clear(), i ? e ? (s = t.SetAnimation(0, i, !1), (this.YZS = s)?.AnimationComplete.Add(this.zZS)) : t.SetAnimation(0, i, !0) : e && t.SetAnimation(0, e, !0))
    }
    JZS()
    {
        this.YZS = void 0
    }
}
exports.DangoBrawlLevelBgItem = DangoBrawlLevelBgItem;
//# sourceMappingURL=DangoBrawlLevelBgItem.js.map
