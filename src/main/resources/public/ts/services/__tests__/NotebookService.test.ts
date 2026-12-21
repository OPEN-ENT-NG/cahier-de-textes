// trick to fake "mock" entcore ng class in order to use service
jest.mock('entcore', () => ({
    ng: {service: jest.fn()}
}));

jest.mock('entcore-toolkit', () => Object.assign({}, (jest as any).requireActual('entcore-toolkit'), {
    http: {get: jest.fn(), post: jest.fn(), put: jest.fn(), delete: jest.fn(), postFile: jest.fn(), putFile: jest.fn()}
}));

import {http} from 'entcore-toolkit';
import {mockHttpResponse} from '../../test-utils/httpMock';
import {notebookService} from "../NotebookService";
import {INotebookRequest, INotebookResponse} from "../../model/Notebook";

describe('notebookService',  () => {
    // Await the service so that the assertion is checked: the previous version called done()
    // synchronously and only produced an unhandled rejection (fatal since node 15).
    it('should call service first', async () => {
        const data = { response: true };
        (http.get as jest.Mock).mockResolvedValueOnce(mockHttpResponse(data, {url: `/diary/notebooks?structure_id=`}));
        const notebookRequest: INotebookRequest = {page: 0};
        const response: INotebookResponse = await notebookService.getNotebooks(notebookRequest);
        expect(response).toEqual(data);
    });
});