"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuDetailPopView = exports.MenuDetailPopItemData = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MenuDetailPopViewItemPanel_1 = require("./MenuDetailPopViewItemPanel");
class MenuDetailPopData {
    constructor() {
        this.Title = "", this.Description = "", this.IsMulti = !1, this.ItemList = []
    }
}
class MenuDetailPopItemData {
    constructor() {
        this.Title = "", this.ShowType = 0, this.ResourcePath = ""
    }
}
exports.MenuDetailPopItemData = MenuDetailPopItemData;
class MenuDetailPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.Pe = void 0, this.EnC = void 0, this.pHC = void 0, this
            .x5e = [], this.tpi = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.OpenParam;
        i && (this.Pe = this.InC(i), this.Pe) && (this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this
                .GetItem(0)), this.Qyi.SetCloseCallBack(this.tpi), this.Qyi.SetTitleTextActive(!1), this.Qyi
            .SetTitleIconVisible(!1), this.Qyi.SetHelpBtnActive(!1), this.EnC =
            new MenuDetailPopViewItemPanel_1.MenuDetailPopViewItemView(void 0, this.GetTexture(4), (i,
            t) => {
                this.SetTextureByPath(i, t)
            }), this.pHC = new MenuDetailPopViewItemPanel_1.MenuDetailPopViewItemView(void 0, this
                .GetTexture(8), (i, t) => {
                    this.SetTextureByPath(i, t)
                }), await Promise.all([this.TnC(this.Pe)]))
    }
    OnStart() {
        this.bl(this.Pe)
    }
    async TnC(t) {
        var e = this.GetItem(1),
            s = [],
            a = this.GetItem(2);
        if (a) {
            for (let i = 0; i < t.ItemList.length; i++) {
                var o = LguiUtil_1.LguiUtil.CopyItem(a, e)
                    ?.GetOwner(),
                    r = new MenuDetailPopViewItemPanel_1.MenuDetailPopViewItemPanel,
                    o = r.CreateThenShowByActorAsync(o);
                this.x5e.push(r), s.push(o)
            }
            await Promise.all(s), a.SetUIActive(!1)
        }
    }
    bl(t) {
        var i = t.IsMulti,
            e = 2 === t.ItemList[0]?.ShowType;
        if (this.GetItem(1)
            .SetUIActive(i), this.GetItem(3)
            .SetUIActive(!i && !e), this.GetItem(7)
            .SetUIActive(!i && e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.Title), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(6), t.Description), i) {
            for (let i = 0; i < t.ItemList.length; i++) this.x5e[i]?.RefreshByData(t.ItemList[i]);
            this.GetItem(1)
                .SetUIActive(!0)
        } else e ? (this.pHC?.RefreshByData(t.ItemList[0]), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
            t.ItemList[0].Title), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 95, "设置弹窗刷新-宽视频", [
            "Item.Title", t.ItemList?.at(0)
            ?.Title
        ])) : this.EnC?.RefreshByData(t.ItemList[0]);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 95, "设置弹窗刷新", ["isMulti", i], ["isFirstWideVideo", e],
            ["WideVideoTitle", t.ItemList?.at(0)
                ?.Title
            ])
    }
    InC(i) {
        var t, i = ConfigManager_1.ConfigManager.MenuBaseConfig?.GetMenuDetailPopConfigById(i);
        if (i) return (t = new MenuDetailPopData)
            .Title = i.Title, t.Description = i.Description, t.ItemList = i.ItemList.map(i => {
                var t = new MenuDetailPopItemData,
                    i = ConfigManager_1.ConfigManager.MenuBaseConfig?.GetMenuDetailPopItemConfigById(i);
                return i && (t.Title = i.Title, t.ShowType = i.ShowType, t.ResourcePath = i
                    .ResourcePath), t
            }), t.IsMulti = 1 < t.ItemList.length, t
    }
    OnBeforeDestroy() {
        this.EnC?.Clear(), this.EnC = void 0, this.pHC?.Clear(), this.pHC = void 0
    }
}
exports.MenuDetailPopView = MenuDetailPopView;
//# sourceMappingURL=MenuDetailPopView.js.map
