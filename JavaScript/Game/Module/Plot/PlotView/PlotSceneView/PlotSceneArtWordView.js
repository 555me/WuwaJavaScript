"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotSceneArtWordView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
FloatingSubtitle3DById_1 = require("../../../../../Core/Define/ConfigQuery/FloatingSubtitle3DById");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
SceneUiView_1 = require("../../../../Ui/SceneUi/SceneUiView");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../Util/LguiUtil");
FloatingSubtitleLanguageUtil_1 = require("../FloatingSubtitleLanguageUtil");
FloatingSubtitleSpaceMarkWatcher_1 = require("../FloatingSubtitleSpaceMarkWatcher");
PlotSceneArtWordTextPanel_1 = require("./PlotSceneArtWordTextPanel");
class PlotSceneArtWordView extends SceneUiView_1.SceneUiView
{
    constructor()
    {
        super(...arguments);
        this.dcS = void 0;
        this.cCM = [];
        this.dCM = !1;
        this.Lo = void 0;
        this.XEM = void 0;
        this.YEM = void 0;
        this.zEM = void 0;
        this.KEM = new FloatingSubtitleSpaceMarkWatcher_1.FloatingSubtitleSpaceMarkWatcher
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    async OnBeforeShowAsyncImplementImplement()
    {
        await this.gCt()
    }
    OnBeforeShow()
    {
        var e = (this.RootActor?.GetComponentByClass(UE.UILangToPrefabComp.StaticClass()))?.GetRootItem();
        e && (this.dcS = new LevelSequencePlayer_1.LevelSequencePlayer(e); this.Lo) && !StringUtils_1.StringUtils.IsEmpty(this.Lo.Audio) && AudioSystem_1.AudioSystem.PostEvent(this.Lo.Audio)
    }
    OnAfterShow()
    {
        (this.dCM ? this.GetItem(2) : this.GetItem(1))?.SetUIActive(!0);
        this.dcS?.PlayLevelSequenceByName("Start")
    }
    async OnBeforeHideAsync()
    {
        this.WaitToDestroy || await this.dcS?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        this.KEM.Stop();
        for (const e of this.cCM) e.Destroy();
        this.cCM.length = 0;
        this.dcS?.Clear();
        this.dcS = void 0
    }
    async gCt()
    {
        this.KEM.Stop(), await this.mCM();
        this.Lo = void 0;
        this.dCM = !1;
        var e = this.GetOpenParamString();
        t = Number(e);
        if (e && Number.isInteger(t))
        {
            const h = FloatingSubtitle3DById_1.configFloatingSubtitle3DById.GetConfig(t);
            if (h)
            {
                this.Lo = h;
                var i = this.GetText(0);
                r = this.GetItem(1);
                o = this.GetItem(2);
                s = this.GetItem(3);
                n = this.GetItem(4);
                s?.SetUIActive(!1), n?.SetUIActive(!1), r?.SetUIActive(!1), o?.SetUIActive(!1);
                const u = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetFontSize(h);
                S = (MultiTextLang_1.configMultiTextLang.GetLocalTextNew(h.TextKey) ?? "").split("\n").filter(e => 0 < e.length);
                if (this.dCM = 1 < S.length; this.dCM)
                {
                    if (o)
                    {
                        var r = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetLayoutScale(u);
                        a = (this.YEM = this.JEM(s; this.YEM, r); this.zEM = this.JEM(n; this.zEM, r), new Array);
                        for (let e = S.length - 1; 0 <= e; e--)
                        {
                            var l = e % 2 == 0 ? n : s;
                            l = l ? LguiUtil_1.LguiUtil.DuplicateActor(l.GetOwner(), o) : void 0;
                            if (l)
                            {
                                const c = new PlotSceneArtWordTextPanel_1.PlotSceneArtWordTextPanel;
                                this.cCM.push(c), a.push(c.CreateByActorAsync(l).then(() =>
                                {
                                    c.ApplyConfig(h, S[e], u);
                                    c.Show()
                                }))
                            }
                        }
                        await Promise.all(a);
                        this.ZEM(o, r)
                    }
                }
                else LguiUtil_1.LguiUtil.SetLocalTextNew(i, h.TextKey), StringUtils_1.StringUtils.IsEmpty(h.Color) || i?.SetColor(UE.Color.FromHex(h.Color)), 0 < u && (i?.SetFontSize(u), i?.SetWidth(u), FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.EnableTextAdaptSize(i));
                this.KEM.Start(i)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[PlotSceneArtWordView]漂浮字幕配置不存在", ["id", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[PlotSceneArtWordView]打开参数不是合法的配置id", ["param", e])
    }
    JEM(e, t, i)
    {
        var r;
        return e ? (r = t ?? e.GetWidth(); e.SetWidth(r * i), r) : t
    }
    ZEM(e, t)
    {
        e = e.GetOwner()?.GetComponentByClass(UE.UIHorizontalLayout.StaticClass());
        e ? (this.XEM ??= e.GetSpacing(); e.SetSpacing(this.XEM * t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[PlotSceneArtWordView]PnlLayout上找不到UIHorizontalLayout, 间距不缩放")
    }
    async mCM()
    {
        var e;
        0 !== this.cCM.length && (e = this.cCM.splice(0; this.cCM.length), await Promise.all(e.map(async e => e.DestroyAsync())))
    }
}
exports.PlotSceneArtWordView = PlotSceneArtWordView;
//# sourceMappingURL=PlotSceneArtWordView.js.map
