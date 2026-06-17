"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.mailParamHandlerMapDefine = void 0, exports.mailParamHandlerMapDefine = new Map([
    ["iconId", {
        Handler: (e, a) => {
            a = Number(a);
            isNaN(a) || e.SetShowSubIconId(a)
        }
    }],
    ["color", {
        Handler: (e, a) => {
            a = a.startsWith("#") ? a.substring(1) : a;
            e.SetShowSubContentColor(a)
        }
    }],
    ["jumpId", {
        Handler: (e, a) => {
            a = Number(a);
            isNaN(a) || e.SetShowSubContentJumpId(a)
        }
    }],
    ["url", {
        Handler: (e, a) => {
            e.SetSubUrl(a)
        }
    }],
    ["showNewMail", {
        Handler: e => {
            e.SetIfShowNewMail(!0)
        }
    }],
    ["useDefaultBrowser", {
        Handler: e => {
            e.SetUseDefaultBrowser(!0)
        }
    }],
    ["isWenjuanxing", {
        Handler: (e, a) => {
            a = Number(a);
            isNaN(a) || e.SetIsQuestion(1 === a)
        }
    }],
    ["wenjuanId", {
        Handler: (e, a) => {
            e.SetQuestionActiveId(a)
        }
    }],
    ["wenjuanTitle", {
        Handler: (e, a) => {
            e.SetSubTitle(a)
        }
    }],
    ["subTitle", {
        Handler: (e, a) => {
            e.SetSubTitle(a)
        }
    }],
    ["wenjuanPass", {
        Handler: (e, a) => {
            e.SetQuestionPass(a)
        }
    }],
    ["is_orientation", {
        Handler: (e, a) => {
            e.SetIfLandscape("landscape" === a)
        }
    }],
    ["needPlayerInfo", {
        Handler: e => {
            e.SetNeedPlayerInfo(!0)
        }
    }],
    ["playerInfoFormatStyle", {
        Handler: (e, a) => {
            a = Number(a);
            isNaN(a) || e.SetPlayerInfoFormatStyle(a)
        }
    }]
]);
//# sourceMappingURL=MailParamHandlerDefine.js.map
