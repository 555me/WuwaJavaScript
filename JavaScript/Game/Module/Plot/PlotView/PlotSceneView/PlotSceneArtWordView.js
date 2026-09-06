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
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
SceneUiView_1 = require("../../../../Ui/SceneUi/SceneUiView");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../Util/LguiUtil");
class PlotSceneArtWordView extends SceneUiView_1.SceneUiView
{
    constructor()
    {
        super(...arguments);
        this.dcS = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnBeforeShow()
    {
        var e = (this.RootActor?.GetComponentByClass(UE.UILangToPrefabComp.StaticClass()))?.GetRootItem();
        e && (this.dcS = new LevelSequencePlayer_1.LevelSequencePlayer(e); this.GetText(0)?.SetUIActive(!1); this.C3y())
    }
    OnAfterShow()
    {
        this.GetText(0)?.SetUIActive(!0);
        this.dcS?.PlayLevelSequenceByName("Start")
    }
    async OnBeforeHideAsync()
    {
        this.WaitToDestroy || await this.dcS?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        this.dcS?.Clear();
        this.dcS = void 0
    }
    C3y()
    {
        var e, i;
        t = this.GetOpenParamString();
        r = Number(t);
        t && Number.isInteger(r) ? (e = FloatingSubtitle3DById_1.configFloatingSubtitle3DById.GetConfig(r)) ? (i = this.GetText(0), LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.TextKey), StringUtils_1.StringUtils.IsEmpty(e.Color) || i?.SetColor(UE.Color.FromHex(e.Color)), 0 < e.Size && (i?.SetFontSize(e.Size), i?.SetWidth(e.Size)), StringUtils_1.StringUtils.IsEmpty(e.Audio) || AudioSystem_1.AudioSystem.PostEvent(e.Audio)) : Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[PlotSceneArtWordView]漂浮字幕配置不存在", ["id", r]) : Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[PlotSceneArtWordView]打开参数不是合法的配置id", ["param", t])
    }
}
exports.PlotSceneArtWordView = PlotSceneArtWordView;
//# sourceMappingURL=PlotSceneArtWordView.js.map
