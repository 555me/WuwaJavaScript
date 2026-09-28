"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LetterBackupDisplayView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
WriteLetterById_1 = require("../../../../Core/Define/ConfigQuery/WriteLetterById");
WriteLetterController_1 = require("../../../LevelGamePlay/WriteLetter/WriteLetterController");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
LguiUtil_1 = require("../../Util/LguiUtil");
LetterBlackScreenSuppressor_1 = require("./LetterBlackScreenSuppressor");
LetterPanel_1 = require("./LetterPanel");
LETTER_BACKUP_TITLE_TID = "Text_LetterBackupDisplay_Title";

function buildLetterTitleTid(e)
{
    return `WriteLetter_${e}_Title`
}

function buildSyntheticTalkItems(e)
{
    if (!e || 0 === e.size) return [];
    var t = [];
    let r = 0;
    for (const i of e) t.push(
    {
        Id: r,
        Name: "",
        TidTalk: i,
        Options: [],
        Actions: []
    }), r++;
    return t
}

function normalizeOpenParam(e)
{
    if ("number" == typeof e && !Number.isNaN(e)) return {
        LetterId: e
    };
    if ("object" == typeof e && null !== e)
        if ("number" == typeof e.LetterId && !Number.isNaN(e.LetterId)) return {
            LetterId: e.LetterId,
            Items: e.Items,
            LetterStyle: e.LetterStyle
        }
}
class LetterBackupDisplayView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.dp0 = void 0;
        this.fWv = new LetterBlackScreenSuppressor_1.LetterBlackScreenSuppressor;
        this.I5t = () =>
        {
            this.xry()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.fWv.Suppress();
        var t = normalizeOpenParam(this.OpenParam);
        if (t)
        {
            var r = WriteLetterById_1.configWriteLetterById.GetConfig(t.LetterId);
            r = void 0 !== r && !!r.Title;
            i = this.GetItem(0);
            i = (i && (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(i), r ? this.lqe.SetTitleLocalText(buildLetterTitleTid(t.LetterId)) : this.lqe.SetTitleLocalText(LETTER_BACKUP_TITLE_TID); this.lqe.SetHelpBtnActive(!1); this.lqe.SetCloseCallBack(this.I5t)); this.GetText(1));
            r = (i && (r ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, buildLetterTitleTid(t.LetterId)) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, LETTER_BACKUP_TITLE_TID)); this.GetItem(2));
            if (r)
            {
                this.dp0 = new LetterPanel_1.LetterPanel, await this.dp0.CreateThenShowByActorAsync(r.GetOwner());
                let e;
                e = t.Items || ((i = ModelManager_1.ModelManager.WriteLetterModel?.GetLetterContentKeys(t.LetterId)) && 0 < i.size ? buildSyntheticTalkItems(i) : WriteLetterController_1.WriteLetterController.CollectDisplayTalkItemsByLetterId(t.LetterId) ?? []);
                r = t.LetterStyle ?? WriteLetterController_1.WriteLetterController.GetLetterStyleByLetterId(t.LetterId);
                this.dp0.ShowReadOnly(e, r)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[LetterBackupDisplayView] 信件面板parent缺失")
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterBackupDisplayView] OpenParam非法或缺失", ["OpenParam", String(this.OpenParam)]);
        this.CloseMe()
    }
    async xry()
    {
        await this.fWv.Restore();
        this.CloseMe()
    }
    OnBeforeDestroy()
    {
        this.fWv.Restore()
    }
}
exports.LetterBackupDisplayView = LetterBackupDisplayView;
//# sourceMappingURL=LetterBackupDisplayView.js.map
