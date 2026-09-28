"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ChatNoticeComponent = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class ChatNoticeComponent
{
    constructor(e, t, o)
    {
        this.xKt = t;
        this.Lqv = o;
        this.FGp = !1;
        this.$pt = void 0;
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(e)
    }
    HandlePushChatRowData(a)
    {
        var r = a.TargetPlayerId;
        if (!ModelManager_1.ModelManager.FriendModel.HasBlockedPlayer(r) && a.IsVisible)
        {
            var i = 1 === a.ContentChatRoomType;
            let e = a.SenderPlayerName;
            i && (r = ModelManager_1.ModelManager.FriendModel.GetFriendById(r)) && (e = r.PlayerName);
            this.FGp || (this.xKt.SetUIActive(!0); this.$pt.PlayLevelSequenceByName("NoticeIn"); this.FGp = !0);
            this.$pt.PlayLevelSequenceByName("NewMassageIn");
            var r = this.Lqv;
            n = ModelManager_1.ModelManager.PlayerInfoModel.GetId() === a.SenderPlayerId;
            let t = void 0;
            o = a.Content;
            if (a.ContentType === Protocol_1.Aki.Protocol.p8n.DIs) t = i ? n ? "Text_TalkToFriend_Text" : "Text_FriendTalkToMe_Text" : "Text_TeamTalk_Text";
            else if (a.ContentType === Protocol_1.Aki.Protocol.p8n.Proto_Emoji)
            {
                var a = Number(a.Content);
                _ = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(a);
                if (!_) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[ChatNoticeComponent] 表情缺少配置", ["表情Id", a]));
                LguiUtil_1.LguiUtil.SetLocalTextNew(r, _.Name);
                o = r.GetText();
                t = i ? n ? "Text_TalkToFriend_Text_Match" : "Text_FriendTalkToMe_Text_Match" : "Text_TeamTalk_Text_Match"
            }
            LguiUtil_1.LguiUtil.SetLocalTextNew(r, t, e, o)
        }
    }
    Destroy()
    {
        this.$pt.Clear()
    }
}
exports.ChatNoticeComponent = ChatNoticeComponent;
//# sourceMappingURL=ChatNoticeComponent.js.map
