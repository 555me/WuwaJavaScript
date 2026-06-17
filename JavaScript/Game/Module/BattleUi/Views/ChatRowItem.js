"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ChatRowDynamicItemInSide = exports.ChatRowDynamicItemSize = exports.ChatRowDynamicItem = exports
    .ChatRowLoopItem = exports.ChatRowItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    BattleChildView_1 = require("./BattleChildView/BattleChildView");
class ChatRowItem extends BattleChildView_1.BattleChildView {
    constructor() {
        super(...arguments), this.jst = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [4, UE.UIText],
            [3, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UISprite]
        ]
    }
    Initialize(e) {
        super.Initialize(), this.jst = e;
        var i = this.GetText(4),
            t = this.GetSprite(1),
            a = this.GetSprite(2),
            r = this.GetText(3),
            o = ModelManager_1.ModelManager.FriendModel,
            s = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
            T = e.SenderPlayerId,
            l = e.TargetPlayerId,
            n = e.Content;
        let _ = void 0;
        if (1 === e.ContentChatRoomType) {
            if (!l) return;
            o = o.GetFriendById(l);
            if (!o) return;
            _ = `<color=#e5d5a1>[${_=o.PlayerName}]</color>`, LguiUtil_1.LguiUtil.SetLocalTextNew(r,
                "Text_FriendTag_Text"), t?.SetUIActive(!0), a?.SetUIActive(!1)
        } else {
            l = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(T)
                ?.PlayerNumber;
            _ = `<color=#aadcef>[${l}P][${_=e.SenderPlayerName}]</color>`, LguiUtil_1.LguiUtil.SetLocalTextNew(
                r, "Text_TeamTag_Text"), t?.SetUIActive(!1), a?.SetUIActive(!0)
        }
        if (e.ContentType === Protocol_1.Aki.Protocol.p8n.DIs && (1 === e.ContentChatRoomType ? s === T ?
                LguiUtil_1.LguiUtil.SetLocalTextNew(i, "Text_TalkToFriendWithOutTag_Text", _, n) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(i, "Text_FriendTalkToMeExpressionWithOutTag_Text", _, n) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(i, "Text_TeamTalkWithoutTag_Text", _, n), i.SetUIActive(!0), i
                .bBestFit = !1), e.ContentType === Protocol_1.Aki.Protocol.p8n.Proto_Emoji) {
            o = Number(e.Content), l = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(o);
            let t = "";
            if (l) {
                r = l.ExpressionTexturePath;
                if (!r) return;
                t = `<texture=${r},0.3/>`
            }
            1 === e.ContentChatRoomType ? s === T ? LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                    "Text_TalkToFriendWithOutTag_Text", _, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                    "Text_FriendTalkToMeExpressionWithOutTag_Text", _, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(
                    i, "Text_TeamTalkWithoutTag_Text", _, t), i.SetUIActive(!0), this.GetHorizontalLayout(0)
                ?.SetAlign(6)
        }
    }
    Reset() {
        super.Reset()
    }
    GetChatRowData() {
        return this.jst
    }
}
exports.ChatRowItem = ChatRowItem;
class ChatRowLoopItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.jst = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [4, UE.UIText],
            [3, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UISprite]
        ]
    }
    Refresh(e, t, i) {
        this.jst = e;
        var a = this.GetText(4),
            r = this.GetSprite(1),
            o = this.GetSprite(2),
            s = this.GetText(3),
            T = ModelManager_1.ModelManager.FriendModel,
            l = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
            n = e.SenderPlayerId,
            _ = e.TargetPlayerId,
            u = e.Content;
        let g = void 0;
        if (1 === e.ContentChatRoomType) {
            if (!_) return;
            T = T.GetFriendById(_);
            if (!T) return;
            g = `<color=#e5d5a1>[${g=T.PlayerName}]</color>`, LguiUtil_1.LguiUtil.SetLocalTextNew(s,
                "Text_FriendTag_Text"), r?.SetUIActive(!0), o?.SetUIActive(!1)
        } else {
            _ = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(n)
                ?.PlayerNumber;
            g = `<color=#aadcef>[${_}P][${g=e.SenderPlayerName}]</color>`, LguiUtil_1.LguiUtil.SetLocalTextNew(
                s, "Text_TeamTag_Text"), r?.SetUIActive(!1), o?.SetUIActive(!0)
        }
        if (e.ContentType === Protocol_1.Aki.Protocol.p8n.DIs && (1 === e.ContentChatRoomType ? l === n ?
                LguiUtil_1.LguiUtil.SetLocalTextNew(a, "Text_TalkToFriendWithOutTag_Text", g, u) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(a, "Text_FriendTalkToMeExpressionWithOutTag_Text", g, u) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(a, "Text_TeamTalkWithoutTag_Text", g, u), a.SetUIActive(!0), a
                .bBestFit = !1), e.ContentType === Protocol_1.Aki.Protocol.p8n.Proto_Emoji) {
            T = Number(e.Content), _ = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(T);
            let t = "";
            if (_) {
                s = _.ExpressionTexturePath;
                if (!s) return;
                t = `<texture=${s},0.3/>`
            }
            1 === e.ContentChatRoomType ? l === n ? LguiUtil_1.LguiUtil.SetLocalTextNew(a,
                    "Text_TalkToFriendWithOutTag_Text", g, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(a,
                    "Text_FriendTalkToMeExpressionWithOutTag_Text", g, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(
                    a, "Text_TeamTalkWithoutTag_Text", g, t), a.SetUIActive(!0), this.GetHorizontalLayout(0)
                ?.SetAlign(6)
        }
    }
    GetChatRowData() {
        return this.jst
    }
}
exports.ChatRowLoopItem = ChatRowLoopItem;
class ChatRowDynamicItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.JAg = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    GetUsingItem(t) {
        return this.GetItem(1)
            .GetOwner()
    }
    Update(t, e) {
        this.JAg?.Update(t, e)
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0), await this.WZt()
    }
    async WZt() {
        this.JAg = new ChatRowDynamicItemInSide, await this.JAg.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner())
    }
    ClearItem() {
        this.Destroy()
    }
}
exports.ChatRowDynamicItem = ChatRowDynamicItem;
class ChatRowDynamicItemSize extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    GetItemSize(t) {
        var e = this.GetItem(1)
            .GetWidth(),
            i = this.GetItem(1)
            .GetHeight();
        return new UE.Vector2D(e, i)
    }
    async Init(t) {
        await super.CreateByActorAsync(t.GetOwner(), void 0, !0)
    }
    ClearItem() {}
}
exports.ChatRowDynamicItemSize = ChatRowDynamicItemSize;
class ChatRowDynamicItemInSide extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    Update(e, t) {
        var i = this.GetText(4),
            a = this.GetSprite(1),
            r = this.GetSprite(2),
            o = this.GetText(3),
            s = ModelManager_1.ModelManager.FriendModel,
            T = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
            l = e.SenderPlayerId,
            n = e.TargetPlayerId,
            _ = e.Content;
        let u = void 0;
        if (1 === e.ContentChatRoomType) {
            if (!n) return;
            s = s.GetFriendById(n);
            if (!s) return;
            u = `<color=#e5d5a1>[${u=s.PlayerName}]</color>`, LguiUtil_1.LguiUtil.SetLocalTextNew(o,
                "Text_FriendTag_Text"), a?.SetUIActive(!0), r?.SetUIActive(!1)
        } else {
            const t = ModelManager_1.ModelManager.OnlineModel?.GetCurrentTeamListById(l)
                ?.PlayerNumber;
            u = `<color=#aadcef>[${t}P][${u=e.SenderPlayerName}]</color>`, LguiUtil_1.LguiUtil.SetLocalTextNew(
                o, "Text_TeamTag_Text"), a?.SetUIActive(!1), r?.SetUIActive(!0)
        }
        if (e.ContentType === Protocol_1.Aki.Protocol.p8n.DIs && (1 === e.ContentChatRoomType ? T === l ?
                LguiUtil_1.LguiUtil.SetLocalTextNew(i, "Text_TalkToFriendWithOutTag_Text", u, _) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(i, "Text_FriendTalkToMeExpressionWithOutTag_Text", u, _) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(i, "Text_TeamTalkWithoutTag_Text", u, _), i.SetUIActive(!0), i
                .bBestFit = !1, this.GetHorizontalLayout(0)
                ?.SetAlign(0)), e.ContentType === Protocol_1.Aki.Protocol.p8n.Proto_Emoji) {
            n = Number(e.Content), s = ConfigManager_1.ConfigManager.ChatConfig.GetExpressionConfig(n);
            let t = "";
            if (s) {
                o = s.ExpressionTexturePath;
                if (!o) return;
                t = `<texture=${o},0.3/>`
            }
            1 === e.ContentChatRoomType ? T === l ? LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                    "Text_TalkToFriendWithOutTag_Text", u, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(i,
                    "Text_FriendTalkToMeExpressionWithOutTag_Text", u, t) : LguiUtil_1.LguiUtil.SetLocalTextNew(
                    i, "Text_TeamTalkWithoutTag_Text", u, t), i.SetUIActive(!0), this.GetHorizontalLayout(0)
                ?.SetAlign(6)
        }
    }
}
exports.ChatRowDynamicItemInSide = ChatRowDynamicItemInSide;
//# sourceMappingURL=ChatRowItem.js.map
