"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.VersionSignRewardItem = exports.NormalRewardItem = exports.ImportantRewardItem = exports
    .SignRewardItemBase = exports.openSignActivityRewardPreviewWhenLocked = void 0;
const UE = require("ue"),
    ItemMotorPreviewByItemId_1 = require("../../../../../Core/Define/ConfigQuery/ItemMotorPreviewByItemId"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    LguiUtil_1 = require("../../../Util/LguiUtil");

function openSignActivityRewardPreviewWhenLocked(e) {
    if (26 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e)) {
        var t = ItemMotorPreviewByItemId_1.configItemMotorPreviewByItemId.GetConfig(e);
        if (t && 0 < t.PreviewId) return void ControllerHolder_1.ControllerHolder.MotorcycleDiyController
            .OpenMotorGeneralPreviewView(t.PreviewId)
    }
    ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e)
}
exports.openSignActivityRewardPreviewWhenLocked = openSignActivityRewardPreviewWhenLocked;
class SignRewardItemBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Index = 0, this.CanGetReward = !1, this.OnClickToGet = void 0, this
            .OnClickToggle = () => {
                this.OnClickToGet?.(this.Index)
            }
    }
    RefreshByData(e, t, i) {}
    GetRewardStateTextId(e) {
        switch (e) {
            case Protocol_1.Aki.Protocol.zps.Z6n:
                return "NeedSign";
            case Protocol_1.Aki.Protocol.zps.CMs:
                return "CanGetReward";
            case Protocol_1.Aki.Protocol.zps.ovs:
                return "CollectActivity_state_recived";
            default:
                return "NeedSign"
        }
    }
    OnBeforeDestroyImplement() {
        this.OnClickToGet = void 0
    }
}
class ImportantRewardItem extends(exports.SignRewardItemBase = SignRewardItemBase) {
    constructor() {
        super(...arguments), this.BigIconPath = ""
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIExtendToggle],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.OnClickToggle]
        ]
    }
    SetDayText(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "DayNum", e)
    }
    SetStateText(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e)
    }
    RefreshByData(e, t, i) {
        this.Index = i, this.SetDayText(i + 1), this.SetStateText(this.GetRewardStateTextId(t));
        var i = t === Protocol_1.Aki.Protocol.zps.ovs,
            s = t === Protocol_1.Aki.Protocol.zps.CMs,
            r = (this.CanGetReward = s, this.GetText(4)),
            t = (r?.SetChangeColor(t === Protocol_1.Aki.Protocol.zps.Z6n, r.changeColor), this.GetItem(6)
                .SetUIActive(i), this.GetItem(9)
                .SetUIActive(!s && !i), this.GetSprite(7)
                .SetUIActive(s), this.GetSprite(1)
                .SetUIActive(s), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s ?
                    "SP_NewSignInBigItemBg_Reward" : "SP_NewSignInBigItemBg_Normal"));
        this.SetSpriteByPath(t, this.GetSprite(0), !1), this.GetItem(8)
            .SetUIActive(s), StringUtils_1.StringUtils.IsEmpty(this.BigIconPath) || this.SetTextureByPath(this
                .BigIconPath, this.GetTexture(2))
    }
}
exports.ImportantRewardItem = ImportantRewardItem;
class NormalRewardItem extends SignRewardItemBase {
    constructor() {
        super(...arguments), this.b3e = void 0, this.Mne = 0, this.q3e = () => {
            this.CanGetReward ? this.OnClickToGet?.(this.Index) : openSignActivityRewardPreviewWhenLocked(this
                .Mne)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIExtendToggle],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.OnClickToggle]
        ]
    }
    async OnBeforeStartAsync() {
        this.b3e = new SmallItemGrid_1.SmallItemGrid, this.b3e.SkipDestroyActor = !0, await this.b3e
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.b3e.GetItemGridExtendToggle()
            .CanExecuteChange.Bind(() => !1), this.b3e.BindOnExtendToggleClicked(this.q3e)
    }
    OnBeforeDestroy() {
        this.b3e && this.AddChild(this.b3e)
    }
    SetDayText(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "DayNum", e)
    }
    SetStateText(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e)
    }
    RefreshByData(e, t, i) {
        this.Index = i, this.Mne = e.ItemId, this.SetDayText(i + 1), this.SetStateText(this.GetRewardStateTextId(
        t));
        var i = t === Protocol_1.Aki.Protocol.zps.ovs,
            s = t === Protocol_1.Aki.Protocol.zps.CMs,
            r = (this.CanGetReward = s, this.GetText(2)),
            r = (r?.SetChangeColor(t === Protocol_1.Aki.Protocol.zps.Z6n, r.changeColor), this.GetItem(4)
                .SetUIActive(i), this.GetSprite(5)
                .SetUIActive(s), this.GetSprite(6)
                .SetUIActive(s), ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s ?
                    "SP_NewSignInSmallItemBg_Reward" : "SP_NewSignInSmallItemBg_Normal"));
        this.SetSpriteByPath(r, this.GetSprite(7), !1), this.GetItem(8)
            .SetUIActive(s), this.cNe(e, t)
    }
    cNe(e, t) {
        var i = e.Count,
            s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.Mne),
            r = t === Protocol_1.Aki.Protocol.zps.CMs,
            o = t === Protocol_1.Aki.Protocol.zps.Z6n,
            a = t === Protocol_1.Aki.Protocol.zps.ovs;
        switch (s) {
            case 1:
                var h = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.Mne),
                    h = {
                        Data: e,
                        ElementId: h.ElementId,
                        Type: 2,
                        ItemConfigId: this.Mne,
                        BottomText: i.toString(),
                        QualityId: h.QualityId,
                        IsReceivableVisible: r,
                        IsLockVisible: o,
                        IsReceivedVisible: a
                    };
                this.b3e.Apply(h);
                break;
            case 3:
                h = {
                    Data: e,
                    Type: 3,
                    ItemConfigId: this.Mne,
                    BottomText: i.toString(),
                    IsReceivableVisible: r,
                    IsLockVisible: o,
                    IsReceivedVisible: a
                };
                this.b3e.Apply(h);
                break;
            default:
                h = {
                    Data: e,
                    Type: 4,
                    ItemConfigId: this.Mne,
                    BottomText: i.toString(),
                    IsReceivableVisible: r,
                    IsLockVisible: o,
                    IsReceivedVisible: a
                };
                this.b3e.Apply(h)
        }
    }
}
exports.NormalRewardItem = NormalRewardItem;
class VersionSignRewardItem extends SignRewardItemBase {
    constructor() {
        super(...arguments), this._Ne = void 0, this.Mne = 0, this.G3e = () => {
            this.CanGetReward ? this.OnClickToGet?.(this.Index) : openSignActivityRewardPreviewWhenLocked(this
                .Mne)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickToggle]
        ]
    }
    OnStart() {
        this._Ne = new SmallItemGrid_1.SmallItemGrid, this._Ne.Initialize(this.GetItem(4)
            .GetOwner()), this._Ne.BindOnCanExecuteChange(() => !1), this._Ne.BindOnExtendToggleClicked(this
            .G3e)
    }
    RefreshByData(e, t, i) {
        this.Index = i, this.Mne = e.ItemId, this.N3e(i + 1);
        var i = t === Protocol_1.Aki.Protocol.zps.ovs,
            s = t === Protocol_1.Aki.Protocol.zps.CMs;
        this.CanGetReward = s, this.O3e(this.GetRewardStateTextId(t)), this.GetItem(1)
            .SetUIActive(s), this.GetItem(2)
            .SetUIActive(i), this.cNe(e, t)
    }
    N3e(e) {
        this.GetText(5)
            .SetText("0" + e.toString())
    }
    O3e(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e)
    }
    cNe(e, t) {
        var i = e.Count,
            s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.Mne),
            r = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.Mne)
            ?.QualityId ?? 1,
            o = t === Protocol_1.Aki.Protocol.zps.CMs,
            a = t === Protocol_1.Aki.Protocol.zps.Z6n,
            h = t === Protocol_1.Aki.Protocol.zps.ovs;
        switch (s) {
            case 1:
                var n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.Mne),
                    n = {
                        Data: e,
                        ElementId: n.ElementId,
                        Type: 2,
                        ItemConfigId: this.Mne,
                        BottomText: i.toString(),
                        QualityId: n.QualityId,
                        IsReceivableVisible: o,
                        IsLockVisible: a,
                        IsReceivedVisible: h
                    };
                this._Ne.Apply(n);
                break;
            case 3:
                n = {
                    Data: e,
                    Type: 3,
                    ItemConfigId: this.Mne,
                    BottomText: i.toString(),
                    IsReceivableVisible: o,
                    IsLockVisible: a,
                    IsReceivedVisible: h
                };
                this._Ne.Apply(n);
                break;
            default:
                n = {
                    Data: e,
                    Type: 4,
                    ItemConfigId: this.Mne,
                    QualityId: r,
                    BottomText: i.toString(),
                    IsReceivableVisible: o,
                    IsLockVisible: a,
                    IsReceivedVisible: h
                };
                this._Ne.Apply(n)
        }
        this.GetItem(6)
            ?.SetUIActive(5 === r)
    }
}
exports.VersionSignRewardItem = VersionSignRewardItem;
//# sourceMappingURL=ActivitySevenDaySignDefine.js.map
